Component({
  properties: {
    images: {
      type: Array,
      value: [],
      observer: 'updateResolved',
    },
    columns: { type: Number, value: 4 },
    gap: { type: Number, value: 8 },
    maxCount: { type: Number, value: 0, observer: 'updateResolved' },
    preview: { type: Boolean, value: true },
  },
  data: {
    resolvedImages: [],
    visibleImages: [],
    showMore: false,
    moreCount: 0,
    previewVisible: false,
    previewIndex: 0,
  },
  lifetimes: {
    attached() { this.updateResolved() },
  },
  methods: {
    updateResolved() {
      const imgs = (this.data.images || []).map(img =>
        typeof img === 'string' ? { url: img, alt: '' } : img
      )
      const visible = this.data.maxCount > 0 ? imgs.slice(0, this.data.maxCount) : imgs
      this.setData({
        resolvedImages: imgs,
        visibleImages: visible,
        showMore: imgs.length > visible.length,
        moreCount: imgs.length - visible.length,
      })
    },
    openPreview(e) {
      if (!this.data.preview) return
      const idx = e.currentTarget.dataset.index
      if (idx < 0 || idx >= this.data.visibleImages.length) return
      this.setData({ previewIndex: idx, previewVisible: true })
    },
    closePreview() {
      this.setData({ previewVisible: false })
    },
    prevImage() {
      const len = this.data.visibleImages.length
      if (!len) return
      this.setData({ previewIndex: (this.data.previewIndex - 1 + len) % len })
    },
    nextImage() {
      const len = this.data.visibleImages.length
      if (!len) return
      this.setData({ previewIndex: (this.data.previewIndex + 1) % len })
    },
  },
})
