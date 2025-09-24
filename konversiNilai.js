const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function konversiNilai(nilaiAngka) {
  if (nilaiAngka >= 85) {
    return 'A';
  } else if (nilaiAngka >= 70) {
    return 'B';
  } else if (nilaiAngka >= 55) {
    return 'C';
  } else if (nilaiAngka >= 40) {
    return 'D';
  } else {
    return 'E';
  }
}

rl.question('Masukkan nilai angka (0-100): ', (inputNilai) => {
  const nilai = parseInt(inputNilai, 10);

  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    console.log('Input tidak valid. Harap masukkan angka antara 0 dan 100.');
  } else {
    const nilaiHuruf = konversiNilai(nilai);
    console.log(`Nilai angka ${nilai} setara dengan nilai huruf: ${nilaiHuruf}`);
  }

  rl.close();
});