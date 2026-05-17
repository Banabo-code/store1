const { createApp } = Vue;

createApp({
  data() {
    return {
      currentSlide: 0,
      timer: null,
      cartItems: [],
      navItems: [
        { label: "首页", href: "#home" },
        { label: "空间分类", href: "#categories" },
        { label: "热卖商品", href: "#products" },
        { label: "购物车", href: "#cart" },
        { label: "品牌服务", href: "#about" },
        { label: "联系", href: "#contact" }
      ],
      slides: [
        {
          kicker: "春夏新品",
          title: "把自然质感带回家",
          text: "精选实木、亲肤织物与舒适比例，打造耐看又好用的日常空间。",
          image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80"
        },
        {
          kicker: "客厅套装",
          title: "从沙发开始，整理家的节奏",
          text: "模块沙发、茶几与收纳柜灵活组合，小户型和大客厅都能从容适配。",
          image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1800&q=80"
        },
        {
          kicker: "餐厨灵感",
          title: "每一次围坐都值得讲究",
          text: "岩板餐桌、弧背餐椅和温润灯光，构成更轻松的用餐时刻。",
          image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1800&q=80"
        }
      ],
      categories: [
        {
          name: "客厅家具",
          image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "卧室家具",
          image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "餐厅家具",
          image: "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "书房家具",
          image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80"
        }
      ],
      products: [
        {
          name: "云感三人沙发",
          desc: "高回弹海绵搭配可拆洗布套，久坐也保持蓬松支撑。",
          price: "3,699",
          tag: "热卖",
          image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "白橡木餐桌",
          desc: "圆角桌边和稳固榫卯结构，适合四到六人家庭聚餐。",
          price: "2,199",
          tag: "新品",
          image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "藤编休闲椅",
          desc: "轻盈椅身配合透气藤面，阳台、卧室和阅读角都合适。",
          price: "899",
          tag: "",
          image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "多格收纳边柜",
          desc: "开放格与柜门组合，常用物和杂物都有自己的位置。",
          price: "1,599",
          tag: "限时",
          image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "静音床架",
          desc: "加厚排骨架与贴地支撑脚，夜间翻身更稳定安静。",
          price: "2,799",
          tag: "",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "升降办公桌",
          desc: "坐站交替调节，桌面走线孔让工作区保持清爽。",
          price: "1,299",
          tag: "推荐",
          image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "弧背餐椅",
          desc: "贴合背部曲线，皮质坐垫易清洁，日常打理更省心。",
          price: "499",
          tag: "",
          image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80"
        },
        {
          name: "模块电视柜",
          desc: "抽屉、开放层和延展台面自由组合，适配不同墙面长度。",
          price: "1,899",
          tag: "爆款",
          image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80"
        }
      ],
      services: [
        { title: "免费设计咨询", text: "根据户型和预算给出家具搭配建议。" },
        { title: "同城送装一体", text: "预约配送、上门安装和摆放调试。" },
        { title: "环保材质甄选", text: "板材、油漆、面料均经过严格筛选。" },
        { title: "长期售后维护", text: "五年结构质保，日常护理持续支持。" }
      ]
    };
  },
  computed: {
    cartCount() {
      return this.cartItems.reduce((total, item) => total + item.quantity, 0);
    },
    cartSubtotal() {
      return this.cartItems
        .reduce((total, item) => total + this.priceNumber(item.price) * item.quantity, 0)
        .toLocaleString("zh-CN");
    }
  },
  mounted() {
    this.startSlider();
  },
  beforeUnmount() {
    this.pauseSlider();
  },
  methods: {
    startSlider() {
      this.pauseSlider();
      this.timer = window.setInterval(this.nextSlide, 4200);
    },
    pauseSlider() {
      if (this.timer) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    },
    prevSlide() {
      this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    },
    goToSlide(index) {
      this.currentSlide = index;
      this.startSlider();
    },
    priceNumber(price) {
      return Number(String(price).replace(/,/g, ""));
    },
    lineTotal(item) {
      return (this.priceNumber(item.price) * item.quantity).toLocaleString("zh-CN");
    },
    addToCart(product) {
      const cartItem = this.cartItems.find((item) => item.name === product.name);

      if (cartItem) {
        cartItem.quantity += 1;
        return;
      }

      this.cartItems.push({
        ...product,
        quantity: 1
      });
    },
    increaseQuantity(item) {
      item.quantity += 1;
    },
    decreaseQuantity(item) {
      if (item.quantity > 1) {
        item.quantity -= 1;
        return;
      }

      this.removeFromCart(item);
    },
    removeFromCart(item) {
      this.cartItems = this.cartItems.filter((cartItem) => cartItem.name !== item.name);
    }
  }
}).mount("#app");
