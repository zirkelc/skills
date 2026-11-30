import CoreGraphics
import Foundation

/**
 Plays mouse and key steps from stdin, one per line, in global coordinates with the origin at the top left:
   move x y seconds | drag x y seconds | click | wait seconds | key <code> [shift|cmd]
 Moves glide with an ease in and out at 120 steps per second, so that the cursor moves like a hand.
 Use it only on a screen the user does not work on, and only after the user agrees.
 */
var pos = CGEvent(source: nil)!.location
var held = false

func post(_ type: CGEventType, _ p: CGPoint) {
  let e = CGEvent(mouseEventSource: CGEventSource(stateID: .hidSystemState), mouseType: type, mouseCursorPosition: p, mouseButton: .left)
  if type == .leftMouseDown || type == .leftMouseUp { e?.setIntegerValueField(.mouseEventClickState, value: 1) }
  e?.post(tap: .cghidEventTap)
}

func glide(to target: CGPoint, seconds: Double) {
  let start = pos
  let steps = max(1, Int(seconds * 120))
  for i in 1...steps {
    let t = Double(i) / Double(steps)
    let e = t < 0.5 ? 4 * t * t * t : 1 - pow(-2 * t + 2, 3) / 2
    pos = CGPoint(x: start.x + (target.x - start.x) * e, y: start.y + (target.y - start.y) * e)
    post(held ? .leftMouseDragged : .mouseMoved, pos)
    usleep(useconds_t(seconds / Double(steps) * 1_000_000))
  }
}

while let line = readLine() {
  let p = line.split(separator: " ").map(String.init)
  guard let cmd = p.first else { continue }
  let n = p.dropFirst().compactMap(Double.init)
  switch cmd {
  case "move", "drag":
    if cmd == "drag" { held = true; post(.leftMouseDown, pos); usleep(80_000) }
    glide(to: CGPoint(x: n[0], y: n[1]), seconds: n[2])
    if cmd == "drag" { usleep(80_000); post(.leftMouseUp, pos); held = false }
  case "click":
    post(.leftMouseDown, pos); usleep(70_000); post(.leftMouseUp, pos)
  case "wait":
    usleep(useconds_t(n[0] * 1_000_000))
  case "key":
    let mod = p.count > 2 ? p[2] : ""
    for down in [true, false] {
      let e = CGEvent(keyboardEventSource: CGEventSource(stateID: .hidSystemState), virtualKey: CGKeyCode(n[0]), keyDown: down)!
      // Explicit flags: without them, a modifier of an earlier event can stay on the next keys.
      e.flags = mod == "shift" ? .maskShift : mod == "cmd" ? .maskCommand : []
      e.post(tap: .cghidEventTap)
      usleep(60_000)
    }
  default:
    break
  }
}
