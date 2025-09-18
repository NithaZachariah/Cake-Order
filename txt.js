$(document).ready(function () {
  $("#calcBtn").click(function () {
    let flavor = parseFloat($("#flavor").val());
    let size = parseFloat($("#size").val());
    let extras = parseFloat($("#extras").val());
    let qty = parseInt($("#qty").val());

    let total = ((flavor * size) + extras) * qty;

    $("#result").text("Total Price: ₹" + total);
  });
});
