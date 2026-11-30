import AppKit
import ApplicationServices

/**
 Shows the frame of an app's menu bar item, or presses it with the Accessibility API.
 Usage: statusitem <bundle-id> frame|press [index]

 On recent macOS, Control Center owns the menu bar items, and a synthetic mouse click does not open them.
 An Accessibility press on the app's AXExtrasMenuBar child does. The process that runs this needs the
 Accessibility permission.
 */
let args = CommandLine.arguments
guard args.count >= 3, let app = NSRunningApplication.runningApplications(withBundleIdentifier: args[1]).first else {
  print("usage: statusitem <bundle-id> frame|press [index] (the app must run)")
  exit(2)
}
let index = args.count > 3 ? Int(args[3]) ?? 0 : 0
let element = AXUIElementCreateApplication(app.processIdentifier)
var bar: CFTypeRef?
guard AXUIElementCopyAttributeValue(element, "AXExtrasMenuBar" as CFString, &bar) == .success else {
  print("error: no menu bar item (or no Accessibility permission)")
  exit(1)
}
var children: CFTypeRef?
AXUIElementCopyAttributeValue(bar as! AXUIElement, kAXChildrenAttribute as CFString, &children)
let item = (children as! [AXUIElement])[index]
if args[2] == "press" {
  print(AXUIElementPerformAction(item, kAXPressAction as CFString) == .success ? "pressed" : "error: press failed")
} else {
  var p: CFTypeRef?
  var s: CFTypeRef?
  AXUIElementCopyAttributeValue(item, kAXPositionAttribute as CFString, &p)
  AXUIElementCopyAttributeValue(item, kAXSizeAttribute as CFString, &s)
  var point = CGPoint.zero
  var size = CGSize.zero
  AXValueGetValue(p as! AXValue, .cgPoint, &point)
  AXValueGetValue(s as! AXValue, .cgSize, &size)
  print("x \(point.x) y \(point.y) w \(size.width) h \(size.height) center \(point.x + size.width / 2)")
}
