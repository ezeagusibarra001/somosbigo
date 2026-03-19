export const getRandomColor = () => {
  const colors = ["#86AEBD", "#8C86BD", "#BD8692", "#BDA886", "#B278B6"];
  return colors[Math.floor(Math.random() * colors.length)];
};
