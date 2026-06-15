Vue.component('do-form', {
    template: '#tpl-do-form',
    props: {
        pengirimanList: {
            type: Array,
            default: function() { return []; }
        },
        paketList: {
            type: Array,
            default: function() { return []; }
        },
        stokData: {
            type: Array,
            default: function() { return []; }
        }
    },
    data: function() {
        return {
            doForm: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketKode: '',
                tanggalKirim: ''
            },
            doErrors: {},
            lastCreated: null
        };
    },
    computed: {
        newDONumber: function() {
            return ApiService.generateDONumber();
        },
        selectedPaketDetail: function() {
            if (!this.doForm.paketKode) return null;
            var kode = this.doForm.paketKode;
            return this.paketList.find(function(p) { return p.kode === kode; }) || null;
        },
        selectedPaketHarga: function() {
            return this.selectedPaketDetail ? this.selectedPaketDetail.harga : 0;
        }
    },
    watch: {
        'doForm.paketKode': function(newVal, oldVal) {
            if (newVal && newVal !== oldVal) {
                var pkt = this.paketList.find(function(p) { return p.kode === newVal; });
                if (pkt) {
                    console.log('Paket dipilih:', pkt.nama, '- Harga:', pkt.harga);
                }
            }
        }
    },
    methods: {
        getStokName: function(kode) {
            var item = this.stokData.find(function(s) { return s.kode === kode; });
            return item ? item.judul : kode;
        },
        validateDO: function() {
            var errs = {};
            if (!this.doForm.nim || this.doForm.nim.trim() === '') errs.nim = 'NIM wajib diisi';
            else if (!/^\d+$/.test(this.doForm.nim.trim())) errs.nim = 'NIM harus berupa angka';
            if (!this.doForm.nama || this.doForm.nama.trim() === '') errs.nama = 'Nama wajib diisi';
            if (!this.doForm.ekspedisi) errs.ekspedisi = 'Ekspedisi wajib dipilih';
            if (!this.doForm.paketKode) errs.paketKode = 'Paket wajib dipilih';
            if (!this.doForm.tanggalKirim) errs.tanggalKirim = 'Tanggal kirim wajib diisi';
            this.doErrors = errs;
            return Object.keys(errs).length === 0;
        },
        getNowString: function() {
            var now = new Date();
            return now.getFullYear() + '-' +
                String(now.getMonth()+1).padStart(2,'0') + '-' +
                String(now.getDate()).padStart(2,'0') + ' ' +
                String(now.getHours()).padStart(2,'0') + ':' +
                String(now.getMinutes()).padStart(2,'0') + ':' +
                String(now.getSeconds()).padStart(2,'0');
        },
        submitDO: function() {
            if (!this.validateDO()) return;

            var record = {
                doNumber: this.newDONumber,
                nim: this.doForm.nim.trim(),
                nama: this.doForm.nama.trim(),
                status: 'Disiapkan',
                ekspedisi: this.doForm.ekspedisi,
                tanggalKirim: this.doForm.tanggalKirim,
                paket: this.doForm.paketKode,
                total: this.selectedPaketHarga,
                perjalanan: [
                    {
                        waktu: this.getNowString(),
                        keterangan: 'Delivery order berhasil dibuat, status: Disiapkan'
                    }
                ]
            };

            this.lastCreated = Object.assign({}, record);
            this.$emit('add-tracking', record);
            this.resetForm();
        },
        resetForm: function() {
            this.doForm = { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: '' };
            this.doErrors = {};
        }
    }
});
