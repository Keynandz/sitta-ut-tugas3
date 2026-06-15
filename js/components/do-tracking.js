Vue.component('do-tracking', {
    template: '#tpl-do-tracking',
    props: {
        trackingData: {
            type: Array,
            default: function() { return []; }
        }
    },
    data: function() {
        return {
            searchQuery: '',
            searchActive: '',
            newProgress: {},
            deliverySteps: ['Disiapkan', 'Tujuan', 'Sedang Diantar', 'Sampai dan Diterima']
        };
    },
    computed: {
        filteredTracking: function() {
            if (!this.searchActive) return this.trackingData;
            var q = this.searchActive.toLowerCase();
            return this.trackingData.filter(function(t) {
                return (t.doNumber && t.doNumber.toLowerCase().indexOf(q) !== -1) ||
                       (t.nim && t.nim.toLowerCase().indexOf(q) !== -1);
            });
        }
    },
    methods: {
        doSearch: function() {
            this.searchActive = this.searchQuery;
        },
        clearSearch: function() {
            this.searchQuery = '';
            this.searchActive = '';
        },
        getStatusIndex: function(status) {
            return this.deliverySteps.indexOf(status);
        },
        isStepReached: function(currentStatus, stepIndex) {
            return this.getStatusIndex(currentStatus) >= stepIndex;
        },
        getProgressWidth: function(status) {
            var idx = this.getStatusIndex(status);
            if (idx <= 0) return '0%';
            return Math.round((idx / (this.deliverySteps.length - 1)) * 100) + '%';
        },
        getStatusClass: function(status) {
            if (status === 'Disiapkan') return 'status-disiapkan';
            if (status === 'Tujuan') return 'status-tujuan';
            if (status === 'Sedang Diantar') return 'status-diantar';
            if (status === 'Sampai dan Diterima') return 'status-diterima';
            return 'status-menipis';
        },
        getNextStatus: function(currentStatus) {
            var idx = this.getStatusIndex(currentStatus);
            if (idx >= 0 && idx < this.deliverySteps.length - 1) {
                return this.deliverySteps[idx + 1];
            }
            return '';
        },
        advanceStatus: function(filteredIdx) {
            var track = this.filteredTracking[filteredIdx];
            if (!track) return;
            var realIdx = this.trackingData.indexOf(track);
            var currentIdx = this.getStatusIndex(track.status);
            if (currentIdx < this.deliverySteps.length - 1) {
                var nextStatus = this.deliverySteps[currentIdx + 1];
                this.$emit('update-status', {
                    index: realIdx,
                    status: nextStatus
                });
            }
        },
        addProgress: function(filteredIdx) {
            var track = this.filteredTracking[filteredIdx];
            if (!track) return;
            var doNum = track.doNumber;
            var ket = this.newProgress[doNum];
            if (!ket || ket.trim() === '') return;

            var realIdx = this.trackingData.indexOf(track);
            this.$emit('add-progress', {
                trackingIndex: realIdx,
                keterangan: ket.trim()
            });

            this.$set(this.newProgress, doNum, '');
        }
    }
});
