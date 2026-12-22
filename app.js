
let selectedJoint = null;

function selectJoint(joint, button) {
  selectedJoint = joint;

  document.querySelectorAll(".joint-grid button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  document.getElementById("jointStatus").textContent =
    "مفصل انتخاب‌شده: " + joint;
}

function evaluateCase() {

  const patientID =
    document.getElementById("patientID").value.trim();

  const postopTime =
    document.getElementById("postopTime").value.trim();

  const painOnset =
    document.getElementById("painOnset").value;

  const painScore =
    document.getElementById("painScore").value;

  const painLocation =
    document.getElementById("painLocation").value.trim();

  const painTrend =
    document.getElementById("painTrend").value;

  const result = document.getElementById("result");

  const redFlags = [
    ...document.querySelectorAll(".redflag:checked")
  ].map(item => item.parentElement.textContent.trim());

  const missing = [];

  if (!selectedJoint) missing.push("نوع آرتروپلاستی");
  if (!patientID) missing.push("شناسه بیمار");
  if (!postopTime) missing.push("زمان پس از جراحی");
  if (!painOnset) missing.push("زمان شروع درد");
  if (painScore === "") missing.push("شدت درد");
  if (!painLocation) missing.push("محل درد");
  if (!painTrend) missing.push("روند درد");

  if (painScore !== "" &&
      (Number(painScore) < 0 ||
       Number(painScore) > 10)) {
    result.textContent =
      "خطا: شدت درد باید بین صفر تا ۱۰ باشد.";
    return;
  }

  if (missing.length > 0) {
    result.textContent =
      "اطلاعات ناقص است:\n" +
      missing.map(x => "• " + x).join("\n") +
      "\n\nتشخیص و تصمیم درمانی ممکن نیست.";
    return;
  }

  let message = "";

  if (redFlags.length > 0) {
    message +=
      "هشدار: علائم هشدار ثبت شده‌اند.\n" +
      "ارزیابی بالینی فوری متناسب با وضعیت بیمار ضروری است.\n\n";
  }

  message +=
    "خلاصه اطلاعات ثبت‌شده\n" +
    "----------------------\n" +
    "شناسه: " + patientID + "\n" +
    "مفصل: " + selectedJoint + "\n" +
    "زمان پس از جراحی: " + postopTime + "\n" +
    "شروع درد: " + painOnset + "\n" +
    "شدت درد: " + painScore + "/10\n" +
    "محل درد: " + painLocation + "\n" +
    "روند درد: " + painTrend + "\n\n";

  message +=
    "علائم هشدار:\n" +
    (redFlags.length
      ? redFlags.join("\n")
      : "علامتی در این فرم انتخاب نشده است.");

  message +=
    "\n\nوضعیت تشخیص: Insufficient data" +
    "\nوضعیت درمان: Further investigation required" +
    "\n\nاین نسخه تشخیص افتراقی یا درمان تولید نمی‌کند. " +
    "عدم ثبت علامت به معنی رد بیماری نیست.";

  result.textContent = message;
}
