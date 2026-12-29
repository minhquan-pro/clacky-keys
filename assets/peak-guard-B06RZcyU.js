// Chạy trên luồng âm thanh. Dùng ngay khối trình duyệt giao, không đệm thêm phím.
// Cả hai kênh dùng cùng mức suy giảm để giữ vị trí trái/phải.
class PeakGuard extends AudioWorkletProcessor {
  gain = 1;
  recovery = 1 / (.050 * sampleRate);

  process([input], [output]) {
    if (!input.length) return false;
    const left = input[0], right = input[1] ?? left;
    const ceiling = .68, start = this.gain;
    let target = 1, slope = this.recovery;
    // Chọn độ dốc đủ để hạ kịp từng đỉnh, hồi dần trong 50 ms.
    for (let i = 0; i < left.length; i++) {
      const peak = Math.max(Math.abs(left[i]), Math.abs(right[i]));
      if (peak <= ceiling) continue;
      const allowed = ceiling / peak;
      target = Math.min(target, allowed);
      slope = Math.min(slope, (allowed - start) / (i + 1));
    }
    const end = start > target ? Math.max : Math.min;
    for (let i = 0; i < left.length; i++) {
      this.gain = end(target, start + slope * (i + 1));
      output[0][i] = left[i] * this.gain;
      output[1][i] = right[i] * this.gain;
    }
    return false;
  }
}
registerProcessor('clacky-peak-guard', PeakGuard);
