/**
 * Bambu Lab 用户评价报告 - 全局数据配置文件
 * 每次新增数据时，只需在此文件中添加对应条目，并上传新的数据文件
 *
 * 更新说明：
 * - 公开评论：按双周会更新，添加 publicMonths 条目 + 对应 data_public_xxx.js 文件
 */
window.REPORT_CONFIG = {

  // ===== 公开评论月份配置 =====
  // label: 下拉显示文字
  // key: 对应 window.DATA_PUBLIC_xxx 变量名
  // file: 对应 JS 文件名（用于动态加载）
  publicMonths: [
    {
      label: "Q1（2026年1-3月）",
      key: "DATA_PUBLIC_Q1",
      file: "data_public_q1.js",
      dateRange: "2026-01-01 ~ 2026-03-31",
      count: 53
    },
    {
      label: "2026年4月",
      key: "DATA_PUBLIC_APR",
      file: "data_public_apr.js",
      dateRange: "2026-04-01 ~ 2026-04-21",
      count: 105
    },
    {
      label: "0522双周会",
      key: "PUBLIC_REVIEWS_0522",
      file: "data_public_0522.js",
      dateRange: "2026-04-22 ~ 2026-05-11",
      count: 105
    },
    {
      label: "0529双周会",
      key: "DATA_PUBLIC_0529",
      file: "data_public_0529.js",
      dateRange: "2026-05-12 ~ 2026-05-24",
      count: 105
    },
    {
      label: "0626双周会",
      key: "DATA_PUBLIC_0626",
      file: "data_public_0626.js",
      dateRange: "2026-05-26 ~ 2026-06-21",
      count: 105
    }
  ]
};
