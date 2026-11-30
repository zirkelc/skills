import CoreGraphics
import Foundation

/**
 Lists the on-screen windows of an app: id, layer, title, width and height. Capture one with
 `screencapture -x -o -l <id> shot.png`, so that the image has only that window and no other app.
 Usage: winid <owner-name> [title]
 */
let args = CommandLine.arguments
guard args.count >= 2 else {
  print("usage: winid <owner-name> [title]")
  exit(2)
}
let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as? [[String: Any]] ?? []
for w in list where (w[kCGWindowOwnerName as String] as? String) == args[1] {
  let title = w[kCGWindowName as String] as? String ?? ""
  if args.count > 2 && title != args[2] { continue }
  let b = w[kCGWindowBounds as String] as? [String: Any] ?? [:]
  print(w[kCGWindowNumber as String] ?? 0, w[kCGWindowLayer as String] ?? 0, "\"\(title)\"", b["Width"] ?? 0, b["Height"] ?? 0)
}
