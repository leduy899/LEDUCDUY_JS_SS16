let employee = [];
let idEmployee = 1;
let isUpdate = null;

let form = document.getElementById("formEmployee");
let fullName = document.getElementById("fullName");
let email = document.getElementById("email");
let dob = document.getElementById("dateOfBirth");
let position = document.getElementById("position");

let errorFullname = document.getElementById("error-fullName");
let errorEmail = document.getElementById("error-email");
let errorDob = document.getElementById("error-dob");
let errorPosition = document.getAnimations("error-position");

let tbody = document.getElementById("tbody");
let footer = document.querySelector(".footer");
let badge = document.querySelector(".badge");
let tittle = document.querySelector("#mainTittle");

let render = () => {
  let tr = document.createElement(`tr`);

  let temp = "";

  employee.forEach((e) => {
    temp += `
    <tr>
    <td>${e.id}</td>
    <td>${e.fullName}</td>
    <td>${e.email}</td>
    <td>${e.dob}</td>
    <td>${e.position}</td>
    <td class = "actions"><button class = "btn-edit">Sửa</button> <button class ="btn-delete">Xoá</button> </td>
    </tr>
    `;
  });
  tbody.innerHTML = temp;
};
render();
