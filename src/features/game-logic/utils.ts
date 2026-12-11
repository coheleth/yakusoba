export function getOtherPlayer(player: number) {
  return (player + 1) % 2;
}

export function titleCase(text: string) {
  return text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
