const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
function updateDisplay() {
    const account = document.getElementById('senderaccount1').value;
    const money = document.getElementById('money01').value;
    const datetime = document.getElementById('datetime').value;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f6f6f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.roundRect(20, 50, canvas.width-40, 500, 16);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.font = '28px Kanit';
    ctx.fillText('บัญชี: ' + account, 50, 120);
    ctx.fillText('จำนวนเงิน: ' + money + ' บาท', 50, 180);
    ctx.fillText('เวลา: ' + datetime, 50, 240);
}
function togglePowerSavingMode() { alert('โหมดประหยัดพลังงานเปิด/ปิด'); }
function downloadImage() {
    const link = document.createElement('a');
    link.download = 'slip.png';
    link.href = canvas.toDataURL();
    link.click();
}
CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    this.beginPath();
    this.moveTo(x+r, y);
    this.arcTo(x+w, y, x+w, y+h, r);
    this.arcTo(x+w, y+h, x, y+h, r);
    this.arcTo(x, y+h, x, y, r);
    this.arcTo(x, y, x+w, y, r);
    this.closePath();
    return this;
};
updateDisplay();