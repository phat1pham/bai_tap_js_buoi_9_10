export class Validator {
  isRequired(valueInput, selectorError) {
    if (valueInput.trim() == "") {
      document.querySelector(selectorError).innerHTML = `Không được bỏ trống!`;
      return false;
    }
    document.querySelector(selectorError).innerHTML = ``;
    return true;
  }
  isLetter(valueInput, selectorError) {
    let regexLetter = /^(?!.*\d)(?!.* {2,})[\p{L}]+(?: [\p{L}]+)*$/u;
    if (!regexLetter.test(valueInput)) {
      document.querySelector(selectorError).innerHTML =
        "Dữ liệu nhập vào là chữ";
      return false;
    }
    document.querySelector(selectorError).innerHTML = "";
    return true;
  }
  isEmail(valueInput, selectorError) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(valueInput)) {
      document.querySelector(selectorError).innerHTML =
        "Email không đúng định dạng";
      return false;
    }
    document.querySelector(selectorError).innerHTML = "";
    return true;
  }
  isPassWord(valueInput, selectorError) {
    const passWordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,10}$/;
    if (!passWordRegex.test(valueInput)) {
      document.querySelector(selectorError).innerHTML =
        "Mật khẩu từ 6-10 ký tự (chứa ít nhất 1 ký tự số, 1 ký tự in hoa, 1 ký tự đặc biệt)";
      return false;
    }
    document.querySelector(selectorError).innerHTML = "";
    return true;
  }
  isDatePicker(valueInput, selectorError) {
    const datePickerRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;
    if (!datePickerRegex.test(valueInput)) {
      document.querySelector(selectorError).innerHTML =
        "Ngày vào làm không đúng định dạng";
      return false;
    }
    document.querySelector(selectorError).innerHTML = "";
    return true;
  }
  isLuongCB(valueInput, selectorError) {
    const luongCBRegex = /^(?:[1-9]\d{6}|1\d{7}|20000000)$/;
    if (!luongCBRegex.test(valueInput)) {
      document.querySelector(selectorError).innerHTML =
        "Lương cơ bản 1 000 000 - 20 000 000";
      return false;
    }
    document.querySelector(selectorError).innerHTML = "";
    return true;
  }
  isSoGio(valueInput, selectorError) {
    const soGioRegex = /^(?:80|8[1-9]|9\d|1\d{2}|200)$/;
    if (!soGioRegex.test(valueInput)) {
      document.querySelector(selectorError).innerHTML =
        "Số giờ làm trong tháng 80 - 200 giờ";
      return false;
    }
    document.querySelector(selectorError).innerHTML = "";
    return true;
  }
}
