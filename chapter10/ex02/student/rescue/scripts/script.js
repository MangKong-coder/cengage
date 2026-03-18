/*
Student Name: Student Name
File Name: script.js
Date: 03/19/2026
*/

//Global variables
var answer = document.querySelector("#answer p");
var heading = document.querySelector("#answer h2");

//Hamburger menu function
function menu() {
    var navlinks = document.getElementById("nav-links");
    var menuicon = document.getElementById("icon");
    if (navlinks.style.display === "block") {
        navlinks.style.display = "none";
        menuicon.style.color = "#2a1f14";
    } else {
        navlinks.style.display = "block";
        menuicon.style.color = "#f6eee4";
    }
}

//FAQ answer functions
function ans1() {
    heading.innerHTML = "Answer:";
    answer.innerHTML = "If you find a baby animal that appears to be alone, observe it from a distance for a few hours. Many animals leave their young while they forage for food. If the mother does not return, contact us for assistance.";
}

function ans2() {
    heading.innerHTML = "Answer:";
    answer.innerHTML = "Animals with rabies may appear disoriented, aggressive, or overly friendly. They may also have difficulty walking or appear paralyzed. Do not approach an animal you suspect has rabies. Contact animal control immediately.";
}

function ans3() {
    heading.innerHTML = "Answer:";
    answer.innerHTML = "No, this is a common myth. Most birds have a limited sense of smell and will not abandon their young if touched by humans. You can safely place the baby bird back in its nest.";
}

function ans4() {
    heading.innerHTML = "Answer:";
    answer.innerHTML = "We are always looking for caring volunteers! Please visit our Contact page or call us to learn more about volunteer opportunities.";
}
