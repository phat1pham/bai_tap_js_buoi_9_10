import { Validator } from "../models/validator.js";

let validate = new Validator();
let {
  isRequired,
  isLetter,
  isEmail,
  isPassWord,
  isDatePicker,
  isLuongCB,
  isSoGio,
} = validate;

let arrNhanVien = [];

function baoLoi(nhanVien) {
  let valid = true;
  for (let key in nhanVien) {
    valid &= isRequired(nhanVien[key], `#err_required_${key}`);
  }
  valid &= isLetter(nhanVien.tenSinhVien, "#err_isLetter_tknv");

  valid &= isEmail(nhanVien.email, "#err_regex_email");

  valid &= isPassWord(nhanVien.password, "#err_regex_password");

  valid &= isDatePicker(nhanVien.datepicker, "#err_regex_datepicker");

  valid &= isLuongCB(nhanVien.luongCB, "#err_regex_luongCB");

  valid &= isSoGio(nhanVien.gioLam, "#err_regex_gioLam");

  return valid;
}

document.querySelector("#btnThemNV").onclick = function (e) {
  e.preventDefault();
  let nhanVien = {};
  let arrInput = document.querySelectorAll("form .form-control");
  for (let input of arrInput) {
    let { id, value } = input;
    nhanVien[input.id] = input.value;
  }

  let valid = true;
  valid = baoLoi(nhanVien);

  if (!valid) {
    return;
  }
  arrNhanVien.push(nhanVien);
  loadTableNhanVien(arrNhanVien);
  document.querySelector("#btnDong").click();
};

window.loadTableNhanVien = function (arrProd) {
  let htmlTr = "";
  for (let prod of arrProd) {
    let chucVu = prod.chucvu;
    let luong = prod.luongCB;
    let gioLam = prod.gioLam;
    let tongLuong = tinhTongLuong(chucVu, luong);
    let xepLoaiNhanVien = xepLoai(gioLam);
    htmlTr += `
            <tr>
                <td>${prod.tknv}</td>
                <td>${prod.name}</td>
                <td>${prod.email}</td>
                <td>${prod.datepicker}</td>
                <td>${chucVu}</td>
                <td>${tongLuong}</td>
                <td>${xepLoaiNhanVien}</td>
                <td>
                    <button class="btn btn-danger" onclick="xoaNhanVien('${prod.tknv}')">Xoá</button>
                    <button class="btn btn-primary mx-2" data-toggle="modal"
									data-target="#myModal" onclick="edit('${prod.tknv}')">Cập nhật</button>
                </td>
            </tr>
        `;
  }

  document.querySelector("#tableDanhSach").innerHTML = htmlTr;
};

window.xoaNhanVien = function (taiKhoan) {
  let indexDel = arrNhanVien.findIndex((prod) => prod.tknv === taiKhoan);
  if (indexDel != -1) {
    arrNhanVien.splice(indexDel, 1);
  }
  loadTableSinhVien(arrNhanVien);
};

window.edit = (taiKhoan) => {
  let prodEdit = arrNhanVien.find((prod) => prod.tknv == taiKhoan);

  if (prodEdit) {
    let arrInput = document.querySelectorAll("form .form-control");

    for (let input of arrInput) {
      // console.log(input.value);
      input.value = prodEdit[input.id];
    }
  }
  document.querySelector("#tknv").disabled = true;
};

document.querySelector("#btnCapNhat").onclick = (e) => {
  //Lấy toàn bộ dữ liệu trên giao diện đưa vào object
  //input: object sau khi người dùng sửa
  let prodUpdate = {};
  let arrInput = document.querySelectorAll("form .form-control");
  for (let input of arrInput) {
    let { id, value } = input;
    prodUpdate[id] = value;
  }

  let valid = true;
  valid = baoLoi(prodUpdate);

  if (!valid) {
    return;
  }
  let prodArray = arrNhanVien.find((item) => item.tknv == prodUpdate.tknv);
  if (prodArray) {
    prodArray.name = prodUpdate.name;
    prodArray.email = prodUpdate.email;
    prodArray.password = prodUpdate.password;
    prodArray.datepicker = prodUpdate.datepicker;
    prodArray.luongCB = prodUpdate.luongCB;
    prodArray.chucvu = prodUpdate.chucvu;
    prodArray.gioLam = prodUpdate.gioLam;
  }
  loadTableNhanVien(arrNhanVien);
  document.querySelector("#tknv").disabled = false;
  document.querySelector("#btnDong").click();
};

function tinhTongLuong(chucvu, luongCB) {
  let tongLuong = luongCB;

  if (chucvu == "Sếp") {
    tongLuong = luongCB * 3;
  } else if (chucvu == "Trưởng phòng") {
    tongLuong = luongCB * 2;
  } else {
    tongLuong = luongCB;
  }

  return tongLuong.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function xepLoai(gioLam) {
  let loai = "";
  if (gioLam >= 192) {
    loai = "Xuất sắc";
  } else if (gioLam >= 176 && gioLam < 192) {
    loai = "Giỏi";
  } else if (gioLam >= 160 && gioLam < 176) {
    loai = "Khá";
  } else {
    loai = "Trung bình";
  }
  return loai;
}
// [
//     {
//         "tknv": "phatpham",
//         "name": "Phạm Văn Phát",
//         "email": "test@gmail.com",
//         "password": "123",
//         "datepicker": "01/01/2026",
//         "luongCB": "1000000",
//         "chucvu": "Sếp",
//         "gioLam": "10"
//     }
// ]
