let criterion_colors = {
  successful: "#0EA62A",
  medium: "#E68609",
  low: "#B40F0F",
};

const block = document.querySelector(".block");

// let precent = 50;

// let result =
//   precent >= 80
//     ? (block.style.backgroundColor = "green")
//     : precent >= 60
//       ? (block.style.backgroundColor = "yellow")
//       : (block.style.backgroundColor = "red");

// console.log(result);

function criterion_status(precent) {
  if (precent >= 80) {
    return criterion_colors.successful;
  } else if (precent >= 60) {
    return criterion_colors.medium;
  } else {
    return criterion_colors.low;
  }
}

block.style.backgroundColor = criterion_status(89)
