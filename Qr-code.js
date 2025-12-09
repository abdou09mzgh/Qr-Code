document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector("button")
  const input = document.getElementById("data")
  const downloadBtn = document.getElementById("download")
  const cardItems = document.querySelector(".card-items")

  const qrContainer = document.createElement("div")
  qrContainer.id = "qrcode"
  qrContainer.style.marginTop = "20px"
  cardItems.appendChild(qrContainer)

  button.addEventListener("click", function () {
    const qrData = input.value.trim()
    qrContainer.innerHTML = ""

    if (!qrData) return

    new QRCode(qrContainer, {
      text: qrData,
      width: 200,
      height: 200
    })
  })

  downloadBtn.addEventListener("click", function () {
    if (!qrContainer.querySelector("img")) return

    html2canvas(qrContainer).then(canvas => {
      const imgData = canvas.toDataURL("image/png")
      const { jsPDF } = window.jspdf
      const pdf = new jsPDF()

      pdf.addImage(imgData, "PNG", 15, 40, 180, 180)
      pdf.save("qr-code.pdf")
    })
  })
})
