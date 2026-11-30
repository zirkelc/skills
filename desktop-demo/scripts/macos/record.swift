import Foundation
import ScreenCaptureKit

/**
 Records one display with only the windows of some apps, at the full pixel scale of the display.
 Usage: record <out.mov> <seconds> <display-index> <bundle-id> [bundle-id ...]

 The filter excludes all other apps from the display. A filter that includes only the given apps makes macOS draw
 a "window being shared" badge in place of the traffic lights, so this one excludes instead. The Apple menu, the
 name of the front app and the purple recording indicator of the real menu bar still show.
 */
final class Done: NSObject, SCRecordingOutputDelegate {
  let sema = DispatchSemaphore(value: 0)
  func recordingOutputDidFinishRecording(_ r: SCRecordingOutput) { sema.signal() }
  func recordingOutput(_ r: SCRecordingOutput, didFailWithError e: Error) {
    FileHandle.standardError.write("error: \(e)\n".data(using: .utf8)!)
    sema.signal()
  }
}

let args = CommandLine.arguments
guard args.count >= 5, let seconds = Double(args[2]), let index = Int(args[3]) else {
  print("usage: record <out.mov> <seconds> <display-index> <bundle-id> [bundle-id ...]")
  exit(2)
}
let url = URL(fileURLWithPath: args[1])
let keep = Set(args.dropFirst(4))
let content = try await SCShareableContent.excludingDesktopWindows(false, onScreenWindowsOnly: false)
let display = content.displays[index]
let others = content.applications.filter { !keep.contains($0.bundleIdentifier) }
let filter = SCContentFilter(display: display, excludingApplications: others, exceptingWindows: [])
let config = SCStreamConfiguration()
let scale = Int(filter.pointPixelScale)
config.width = display.width * scale
config.height = display.height * scale
config.showsCursor = true
config.minimumFrameInterval = CMTime(value: 1, timescale: 60)
config.queueDepth = 8
config.backgroundColor = .black
let stream = SCStream(filter: filter, configuration: config, delegate: nil)
let output = SCRecordingOutputConfiguration()
output.outputURL = url
output.outputFileType = .mov
output.videoCodecType = .hevc
let done = Done()
try stream.addRecordingOutput(SCRecordingOutput(configuration: output, delegate: done))
try await stream.startCapture()
print("recording \(display.width)x\(display.height) pt at scale \(scale) for \(seconds) s")
try await Task.sleep(for: .seconds(seconds))
try await stream.stopCapture()
_ = done.sema.wait(timeout: .now() + 5)
print("saved \(url.path)")
