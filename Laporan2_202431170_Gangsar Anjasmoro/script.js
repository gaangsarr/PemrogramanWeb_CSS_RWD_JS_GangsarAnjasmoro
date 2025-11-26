const desc = document.getElementsByClassName("description");
const btn = document.getElementsByClassName("button-card");
const css = document.querySelectorAll('link[rel="stylesheet"]');
const displayNone = "none";
const displayBlock = "block";

function modeHancur() {
  css[0].disabled = true;
}

function modeRapih() {
  css[0].disabled = false;
}

function halamanGambar() {
  window.location.href = "gambar.html";
}

function keIndex() {
  window.location.href = "index.html";
}

function hilang1() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[1];
    const button = btn[0];
    text.style.display = displayNone;
    button.style.display = displayBlock;
  }
}

function hilang2() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[2];
    text.style.display = displayNone;
    const button = btn[1];
    button.style.display = displayBlock;
  }
}

function hilang3() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[3];
    text.style.display = displayNone;
    const button = btn[2];
    button.style.display = displayBlock;
  }
}

function hilang4() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[4];
    text.style.display = displayNone;
    const button = btn[3];
    button.style.display = displayBlock;
  }
}

function hilang5() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[5];
    text.style.display = displayNone;
    const button = btn[4];
    button.style.display = displayBlock;
  }
}

function hilang6() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[6];
    text.style.display = displayNone;
    const button = btn[5];
    button.style.display = displayBlock;
  }
}

function hilang7() {
  let ans = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");

  if (ans) {
    const text = desc[7];
    text.style.display = displayNone;
    const button = btn[6];
    button.style.display = displayBlock;
  }
}

function munculDesc1() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[1].style.display = displayBlock;
    btn[0].style.display = displayNone;
  }
}
function munculDesc2() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[2].style.display = displayBlock;
    btn[1].style.display = displayNone;
  }
}
function munculDesc3() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[3].style.display = displayBlock;
    btn[2].style.display = displayNone;
  }
}
function munculDesc4() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[4].style.display = displayBlock;
    btn[3].style.display = displayNone;
  }
}
function munculDesc5() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[5].style.display = displayBlock;
    btn[4].style.display = displayNone;
  }
}
function munculDesc6() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[6].style.display = displayBlock;
    btn[5].style.display = displayNone;
  }
}
function munculDesc7() {
  const ans = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
  if (ans) {
    desc[7].style.display = displayBlock;
    btn[6].style.display = displayNone;
  }
}
