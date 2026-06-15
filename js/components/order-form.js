Vue.component('order-form', {
    template: '#tpl-order-form',
    props: {
        editData: {
            type: Object,
            default: null
        },
        isEdit: {
            type: Boolean,
            default: false
        },
        upbjjList: {
            type: Array,
            default: function() { return []; }
        },
        kategoriList: {
            type: Array,
            default: function() { return []; }
        }
    },
    data: function() {
        return {
            form: {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ''
            },
            errors: {}
        };
    },
    watch: {
        editData: {
            handler: function(newVal) {
                if (newVal && this.isEdit) {
                    this.form = Object.assign({}, newVal);
                }
            },
            immediate: true,
            deep: true
        }
    },
    methods: {
        validate: function() {
            var errs = {};
            if (!this.form.kode || this.form.kode.trim() === '') errs.kode = 'Kode wajib diisi';
            if (!this.form.judul || this.form.judul.trim() === '') errs.judul = 'Judul wajib diisi';
            if (!this.form.kategori) errs.kategori = 'Kategori wajib dipilih';
            if (!this.form.upbjj) errs.upbjj = 'UT-Daerah wajib dipilih';
            if (!this.form.lokasiRak || this.form.lokasiRak.trim() === '') errs.lokasiRak = 'Lokasi rak wajib diisi';
            if (!this.form.harga || this.form.harga <= 0) errs.harga = 'Harga harus lebih dari 0';
            if (this.form.qty === null || this.form.qty === '' || this.form.qty < 0) errs.qty = 'Stok tidak boleh negatif';
            if (this.form.safety === null || this.form.safety === '' || this.form.safety < 0) errs.safety = 'Safety stock tidak boleh negatif';
            this.errors = errs;
            return Object.keys(errs).length === 0;
        },
        submitForm: function() {
            if (this.validate()) {
                this.$emit('submit', Object.assign({}, this.form));
                if (!this.isEdit) {
                    this.resetForm();
                }
            }
        },
        resetForm: function() {
            this.form = {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ''
            };
            this.errors = {};
        }
    }
});
