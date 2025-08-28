document
    .getElementById("biodataform")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const alamat = document.getElementById("alamat").value;
        const sekolah = document.getElementById("sekolah").value;
        const hobi = document.getElementById("hobi").value;
        const keterangan = document.getElementById("keterangan").value;
        const country = document.getElementById("country").value;
        const gender = document.getElementById("gender").value;

        const nameOutput = document.getElementById("username-output");
        const alamatOutput = document.getElementById("alamat-output");
        const sekolahOutput = document.getElementById("sekolah-output");
        const hobiOutput = document.getElementById("hobi-output");
        const keteranganOutput = document.getElementById("keterangan-output");
        const countryOutput = document.getElementById("country-output");
        const genderOutput = document.getElementById("gender-output");

        nameOutput.innerHTML = name;
        alamatOutput.innerHTML = alamat;
        sekolahOutput.innerHTML = sekolah;
        hobiOutput.innerHTML = hobi;
        keteranganOutput.innerHTML = keterangan;
        countryOutput.innerHTML = country;
        genderOutput.innerHTML = gender;

        const hasil = {
            Nama_Lengkap: name,
            Alamat: alamat,
            Sekolah: sekolah,
            Hobi: hobi,
            Keterangan: keterangan,
            Negara: country,
            Jenis_Kelamin: gender,
        }


        console.log(hasil);
        alert("Berhasil kirim Data!")
    } );