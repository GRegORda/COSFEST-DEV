$("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").click(function () {
  $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeOut(400);
  $("#rules_1, #rules_2, #rules_3, #rules_4, #rules_5, #rules_6").fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення правил, але до появи li
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#li1, #li2, #li3, #li4, #li5, #li6, #li7, #li8, #li9, #li10, #main_h1").fadeIn(400);
  });
});

const lisToHide = "#li1, #li2, #li3, #li4, #li5, #li6, #li7, #li8, #li9, #li10, #main_h1";

$('#li1').click(function () {
  $(lisToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення li, але до появи exit та rules_1
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeIn(400);
    $("#rules_1").fadeIn(400);
  });
});

$('#li2').click(function () {
  $(lisToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення li, але до появи exit та rules_2
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeIn(400);
    $("#rules_2").fadeIn(400);
  });
});

$('#li3').click(function () {
  $(lisToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення li, але до появи exit та rules_3
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeIn(400);
    $("#rules_3").fadeIn(400);
  });
});

$('#li4').click(function () {
  $(lisToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення li, але до появи exit та rules_4
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeIn(400);
    $("#rules_4").fadeIn(400);
  });
});

$('#li5').click(function () {
  $(lisToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення li, але до появи exit та rules_5
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeIn(400);
    $("#rules_5").fadeIn(400);
  });
});

$('#li6').click(function () {
  $(lisToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення li, але до появи exit та rules_5
    $('html, body').animate({ scrollTop: 0 }, 0); 
    $("#exit1, #exit2, #exit3, #exit4, #exit5, #exit6").fadeIn(400);
    $("#rules_6").fadeIn(400);
  });
});


// Змінна, що містить селектори для всіх блоків info, які потрібно приховувати
const infoToHide = "#info1, #info2, #info3";

// Обробник кліку для кнопки Small Market (#but1)
$('#but1').click(function () {
  $(infoToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення info-блоків
    // Додаємо невелику затримку (наприклад, 100мс) перед появою нового блоку
    $("#info1").delay(400).fadeIn(400); // Показуємо тільки info1
  });
});

// Обробник кліку для кнопки Foodcourt (#but2)
$('#but2').click(function () {
  $(infoToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення info-блоків

    // Додаємо невелику затримку (наприклад, 100мс) перед появою нового блоку
    $("#info2").delay(400).fadeIn(400); // Показуємо тільки info2
  });
});

// Обробник кліку для кнопки GameZone (#but3)
$('#but3').click(function () {
  $(infoToHide).fadeOut(400, function () {
    // Прокрутка до верху відбувається після зникнення info-блоків


    // Додаємо невелику затримку (наприклад, 100мс) перед появою нового блоку
    $("#info3").delay(400).fadeIn(400); // Показуємо тільки info3
  });
});