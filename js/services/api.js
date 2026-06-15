const CACHE_KEY = 'sitta_data_cache';

const ApiService = {
    data: null,

    async init() {
        var cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            try {
                this.data = JSON.parse(cached);
                return this.data;
            } catch (e) {
                localStorage.removeItem(CACHE_KEY);
            }
        }
        var response = await fetch('data/dataBahanAjar.json');
        if (!response.ok) throw new Error('Gagal memuat data JSON');
        this.data = await response.json();
        this.saveToCache();
        return this.data;
    },

    saveToCache: function() {
        localStorage.setItem(CACHE_KEY, JSON.stringify(this.data));
    },

    getStok: function() {
        return this.data ? this.data.stok : [];
    },

    getTracking: function() {
        return this.data ? this.data.tracking : [];
    },

    getUpbjjList: function() {
        return this.data ? this.data.upbjjList : [];
    },

    getKategoriList: function() {
        return this.data ? this.data.kategoriList : [];
    },

    getPaketList: function() {
        return this.data ? this.data.paket : [];
    },

    getPengirimanList: function() {
        return this.data ? this.data.pengirimanList : [];
    },

    addStok: function(item) {
        if (this.data) {
            this.data.stok.push(item);
            this.saveToCache();
        }
    },

    updateStok: function(index, item) {
        if (this.data && this.data.stok[index] !== undefined) {
            this.data.stok.splice(index, 1, item);
            this.saveToCache();
        }
    },

    deleteStok: function(index) {
        if (this.data && this.data.stok[index] !== undefined) {
            this.data.stok.splice(index, 1);
            this.saveToCache();
        }
    },

    addTracking: function(record) {
        if (this.data) {
            this.data.tracking.push(record);
            this.saveToCache();
        }
    },

    updateTrackingStatus: function(index, newStatus) {
        if (this.data && this.data.tracking[index]) {
            this.data.tracking[index].status = newStatus;
            var now = new Date();
            var waktuStr = now.getFullYear() + '-' +
                String(now.getMonth()+1).padStart(2,'0') + '-' +
                String(now.getDate()).padStart(2,'0') + ' ' +
                String(now.getHours()).padStart(2,'0') + ':' +
                String(now.getMinutes()).padStart(2,'0') + ':' +
                String(now.getSeconds()).padStart(2,'0');
            this.data.tracking[index].perjalanan.push({
                waktu: waktuStr,
                keterangan: 'Status berubah menjadi: ' + newStatus
            });
            this.saveToCache();
        }
    },

    addProgress: function(trackIndex, keterangan) {
        if (this.data && this.data.tracking[trackIndex]) {
            var now = new Date();
            var waktuStr = now.getFullYear() + '-' +
                String(now.getMonth()+1).padStart(2,'0') + '-' +
                String(now.getDate()).padStart(2,'0') + ' ' +
                String(now.getHours()).padStart(2,'0') + ':' +
                String(now.getMinutes()).padStart(2,'0') + ':' +
                String(now.getSeconds()).padStart(2,'0');
            this.data.tracking[trackIndex].perjalanan.push({
                waktu: waktuStr,
                keterangan: keterangan
            });
            this.saveToCache();
        }
    },

    generateDONumber: function() {
        var year = new Date().getFullYear();
        var prefix = 'DO' + year + '-';
        var maxSeq = 0;
        if (this.data && this.data.tracking) {
            this.data.tracking.forEach(function(t) {
                var doNum = t.doNumber || '';
                if (doNum.startsWith(prefix)) {
                    var seq = parseInt(doNum.replace(prefix, ''), 10);
                    if (seq > maxSeq) maxSeq = seq;
                }
            });
        }
        var nextSeq = String(maxSeq + 1).padStart(4, '0');
        return prefix + nextSeq;
    },

    getPaketByKode: function(kode) {
        if (!this.data || !this.data.paket) return null;
        return this.data.paket.find(function(p) { return p.kode === kode; }) || null;
    },

    getStokByKode: function(kode) {
        if (!this.data || !this.data.stok) return null;
        return this.data.stok.find(function(s) { return s.kode === kode; }) || null;
    },

    resetToDefault: function() {
        localStorage.removeItem(CACHE_KEY);
    }
};
