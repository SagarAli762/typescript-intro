type Action = "start" | "pause" | "stop" | "submit" | "reset";
function handleAction(action: Action) {
  console.log(`Action: ${action}`);
}
handleAction("start");
handleAction("submit");
