new Vue({

    el:'#trackingApp',

    data:{

        paket:
        dataBahanAjar.paket,

        tracking:
        dataBahanAjar.tracking,

        form:{
            nim:'',
            nama:'',
            paket:'',
            tanggalKirim:''
        }
    },

    computed:{

        selectedPaket(){

            return this.paket.find(

                p => p.kode ==
                this.form.paket

            );
        },

        selectedTracking(){

            let kode =

            Object.keys(
                this.tracking
            )[0];

            return this.tracking[kode];
        }

    },

    methods:{

        tambahDO(){

            if(

                this.form.nim == '' ||

                this.form.nama == '' ||

                this.form.paket == ''

            ){

                alert(
                  "Data belum lengkap"
                );

                return;
            }

            let nomor =

            Object.keys(
                this.tracking
            ).length + 1;

            let kode =

            'DO2025-' +

            String(nomor)
            .padStart(3,'0');

            this.tracking[kode] = {

                nim:
                this.form.nim,

                nama:
                this.form.nama,

                paket:
                this.form.paket,

                tanggalKirim:
                this.form.tanggalKirim

            };

            alert(
              "DO berhasil ditambah"
            );

            this.form.nim='';

            this.form.nama='';

            this.form.paket='';

            this.form.tanggalKirim='';

        }

    },

    watch:{

        'form.paket'(value){

            console.log(
              "Paket dipilih:",
              value
            );
        },

        'form.nama'(value){

            console.log(
              "Nama berubah:",
              value
            );
        }

    }

});