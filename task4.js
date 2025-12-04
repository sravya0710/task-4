const btn = document.querySelector("button");

btn.addEventListener("click", () => {
    let num = document.getElementById("number").value;

    if (num === "") {
        document.getElementById("result").innerText = "Please enter a number!";
        return;
    }

    // Reverse the number
    let reversed = num.toString().split("").reverse().join("");

    document.getElementById("result").innerText = "Reversed Number: " + reversed;
});
