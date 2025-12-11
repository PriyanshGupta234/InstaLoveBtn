let isStatus = document.querySelector("h5");

let addFriend = document.querySelector("#add");
let check = 0;

addFriend.addEventListener("click", function () {
    if (check === 0) {
        isStatus.innerHTML = "Friend";
        isStatus.style.color = "Green";
        addFriend.innerHTML = "Remove"
        check = 1;
    } else {
        isStatus.innerHTML = "Stranger";
        isStatus.style.color = "red";
        addFriend.innerHTML = "Add Friend"
        check = 0;
    }
})