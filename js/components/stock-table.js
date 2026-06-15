Vue.component('ba-stock-table', {
    template: '#tpl-stock-table',
    props: {
        stokData: {
            type: Array,
            default: function() { return []; }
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
            filterUpbjj: '',
            filterKategori: '',
            filterLowStock: false,
            sortBy: '',
            sortDir: 'asc',
            showAddForm: false,
            showEditForm: false,
            editingItem: null,
            editingIndex: -1,
            showDeleteModal: false,
            deleteTarget: null
        };
    },
    computed: {
        availableKategori: function() {
            if (!this.filterUpbjj) return this.kategoriList;
            var upbjj = this.filterUpbjj;
            var categories = [];
            this.stokData.forEach(function(item) {
                if (item.upbjj === upbjj && categories.indexOf(item.kategori) === -1) {
                    categories.push(item.kategori);
                }
            });
            return categories;
        },
        filteredSortedStok: function() {
            var self = this;
            var result = this.stokData.slice();

            if (this.filterUpbjj) {
                result = result.filter(function(item) {
                    return item.upbjj === self.filterUpbjj;
                });
            }

            if (this.filterKategori) {
                result = result.filter(function(item) {
                    return item.kategori === self.filterKategori;
                });
            }

            if (this.filterLowStock) {
                result = result.filter(function(item) {
                    return item.qty < item.safety || item.qty === 0;
                });
            }

            if (this.sortBy) {
                var dir = this.sortDir === 'asc' ? 1 : -1;
                var field = this.sortBy;
                result.sort(function(a, b) {
                    if (typeof a[field] === 'string') {
                        return a[field].localeCompare(b[field]) * dir;
                    }
                    return (a[field] - b[field]) * dir;
                });
            }

            return result;
        }
    },
    watch: {
        filterUpbjj: function() {
            this.filterKategori = '';
        }
    },
    methods: {
        toggleSort: function(field) {
            if (this.sortBy === field) {
                this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
            } else {
                this.sortBy = field;
                this.sortDir = 'asc';
            }
        },
        resetFilter: function() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterLowStock = false;
            this.sortBy = '';
            this.sortDir = 'asc';
        },
        onAddStok: function(formData) {
            this.$emit('add-stok', formData);
            this.showAddForm = false;
        },
        startEdit: function(item) {
            this.editingItem = Object.assign({}, item);
            this.editingIndex = this.stokData.indexOf(item);
            this.showEditForm = true;
            this.showAddForm = false;
        },
        onUpdateStok: function(formData) {
            this.$emit('update-stok', { index: this.editingIndex, data: formData });
            this.showEditForm = false;
            this.editingItem = null;
        },
        confirmDelete: function(item, index) {
            this.deleteTarget = { item: item, index: index };
            this.showDeleteModal = true;
        },
        onDeleteStok: function() {
            if (this.deleteTarget) {
                this.$emit('delete-stok', this.deleteTarget.index);
            }
            this.showDeleteModal = false;
            this.deleteTarget = null;
        }
    }
});
