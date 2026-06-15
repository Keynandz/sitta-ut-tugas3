Vue.filter('rupiah', function(value) {
    if (!value && value !== 0) return '';
    return 'Rp ' + Number(value).toLocaleString('id-ID');
});

Vue.filter('satuan', function(value, unit) {
    if (!value && value !== 0) return '';
    return value + ' ' + (unit || 'buah');
});

Vue.filter('tanggal', function(value) {
    if (!value) return '';
    var bulan = ['Januari','Februari','Maret','April','Mei','Juni',
                 'Juli','Agustus','September','Oktober','November','Desember'];
    var parts = value.split('-');
    if (parts.length === 3) {
        var tgl = parseInt(parts[2], 10);
        var bln = parseInt(parts[1], 10) - 1;
        var thn = parts[0];
        return tgl + ' ' + bulan[bln] + ' ' + thn;
    }
    return value;
});

function initApp() {
    ApiService.init().then(function(data) {
        new Vue({
            el: '#app',
            data: {
                tab: 'stok',
                stokData: [],
                trackingData: [],
                upbjjList: [],
                kategoriList: [],
                paketList: [],
                pengirimanList: []
            },
            created: function() {
                this.loadData();
            },
            methods: {
                loadData: function() {
                    this.stokData = ApiService.getStok();
                    this.trackingData = ApiService.getTracking();
                    this.upbjjList = ApiService.getUpbjjList();
                    this.kategoriList = ApiService.getKategoriList();
                    this.paketList = ApiService.getPaketList();
                    this.pengirimanList = ApiService.getPengirimanList();
                },
                onAddStok: function(formData) {
                    ApiService.addStok(formData);
                    this.loadData();
                },
                onUpdateStok: function(payload) {
                    ApiService.updateStok(payload.index, payload.data);
                    this.loadData();
                },
                onDeleteStok: function(index) {
                    ApiService.deleteStok(index);
                    this.loadData();
                },
                onAddTracking: function(record) {
                    ApiService.addTracking(record);
                    this.loadData();
                },
                onUpdateStatus: function(payload) {
                    ApiService.updateTrackingStatus(payload.index, payload.status);
                    this.loadData();
                },
                onAddProgress: function(payload) {
                    ApiService.addProgress(payload.trackingIndex, payload.keterangan);
                    this.loadData();
                }
            }
        });
    }).catch(function(err) {
        console.error('Gagal inisialisasi aplikasi:', err);
        document.getElementById('app').innerHTML =
            '<div style="padding:40px;text-align:center;color:red;">' +
            '<h2>Gagal memuat data</h2>' +
            '<p>Pastikan file dataBahanAjar.json tersedia dan server berjalan.</p></div>';
    });
}

initApp();
