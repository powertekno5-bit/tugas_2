new Vue({

    el:'#app',

    data:{

        upbjjList:
        dataBahanAjar.upbjjList,

        kategoriList:
        dataBahanAjar.kategoriList,

        stok:
        dataBahanAjar.stok,

        filterUpbjj:'',
        filterKategori:'',
        sortBy:'',
        reorderOnly:false,

        form:{
            index:null,
            kode:'',
            judul:'',
            qty:0,
            safety:0
        }
    },

    computed:{

        filteredStok(){

            let hasil = [...this.stok];

            // FILTER UPBJJ

            if(this.filterUpbjj){

                hasil = hasil.filter(
                    x => x.upbjj ==
                    this.filterUpbjj
                );
            }

            // FILTER KATEGORI

            if(this.filterKategori){

                hasil = hasil.filter(
                    x => x.kategori ==
                    this.filterKategori
                );
            }

            // FILTER REORDER

            if(this.reorderOnly){

                hasil = hasil.filter(
                    x => x.qty < x.safety
                );
            }

            // SORTING

            if(this.sortBy){

                hasil.sort((a,b)=>{

                    if(
                        a[this.sortBy] <
                        b[this.sortBy]
                    ){
                        return -1;
                    }

                    if(
                        a[this.sortBy] >
                        b[this.sortBy]
                    ){
                        return 1;
                    }

                    return 0;

                });
            }

            return hasil;
        },

        totalAman(){

            return this.stok.filter(

                x => x.qty >= x.safety

            ).length;
        },

        totalMenipis(){

            return this.stok.filter(

                x =>
                x.qty < x.safety &&
                x.qty > 0

            ).length;
        },

        totalKosong(){

            return this.stok.filter(

                x => x.qty == 0

            ).length;
        }

    },

    methods:{

        resetFilter(){

            this.filterUpbjj='';

            this.filterKategori='';

            this.sortBy='';

            this.reorderOnly=false;

        },

        editData(item){

            this.form.index =
            this.stok.indexOf(item);

            this.form.kode =
            item.kode;

            this.form.judul =
            item.judul;

            this.form.qty =
            item.qty;

            this.form.safety =
            item.safety;

        },

        simpanData(){

            if(

                this.form.kode == '' ||

                this.form.judul == ''

            ){

                alert(
                  "Data belum lengkap"
                );

                return;
            }

            // UPDATE

            if(this.form.index !== null){

                this.stok[
                    this.form.index
                ].kode =
                this.form.kode;

                this.stok[
                    this.form.index
                ].judul =
                this.form.judul;

                this.stok[
                    this.form.index
                ].qty =
                this.form.qty;

                this.stok[
                    this.form.index
                ].safety =
                this.form.safety;

                alert(
                  "Data berhasil diupdate"
                );

            }

            // TAMBAH

            else {

                this.stok.push({

                    kode:
                    this.form.kode,

                    judul:
                    this.form.judul,

                    kategori:
                    'MK Wajib',

                    upbjj:
                    'Jakarta',

                    lokasiRak:
                    'R1',

                    harga:
                    50000,

                    qty:
                    this.form.qty,

                    safety:
                    this.form.safety,

                    catatanHTML:
                    'Data Baru'

                });

                alert(
                  "Data berhasil ditambah"
                );

            }

            // RESET FORM

            this.form.index = null;

            this.form.kode='';

            this.form.judul='';

            this.form.qty=0;

            this.form.safety=0;

        }

    },

    watch:{

        filterUpbjj(value){

            console.log(
              "UPBJJ berubah:",
              value
            );
        },

        reorderOnly(value){

            console.log(
              "Filter reorder:",
              value
            );
        }

    }

});