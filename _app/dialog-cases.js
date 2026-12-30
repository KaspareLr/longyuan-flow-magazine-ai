const cases = [
  {
    "id": "login",
    "title": "登录",
    "group": "账号",
    "when": "访客点击登录，或提交付费操作",
    "use": "在当前页验证身份。关闭后留在原页，登录后继续原流程。",
    "html": "<dialog class=\"club-account-dialog qikan-auth-dialog qikan-auth-styled qikan-auth-login\" aria-labelledby=\"qikan-auth-title\" open=\"\"><button type=\"button\" class=\"qikan-auth-close\" aria-label=\"关闭账号弹窗\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button><div data-auth-content=\"\"><img class=\"qikan-auth-brand\" src=\"assets/longyuan-home/longyuan-logo-v2.png\" alt=\"龙源期刊网\" width=\"98\" height=\"32\" loading=\"lazy\"><h2 id=\"qikan-auth-title\" tabindex=\"-1\">登录</h2><p class=\"qikan-auth-description\">继续你的阅读</p>\n   <div class=\"qikan-auth-tabs\" role=\"group\" aria-label=\"账号操作\">\n    <button type=\"button\" data-auth-mode=\"login\" aria-pressed=\"true\">登录</button>\n    <button type=\"button\" data-auth-mode=\"register\" aria-pressed=\"false\">注册</button></div>\n   <form class=\"qikan-auth-form\" novalidate=\"\">\n    <label><span class=\"qikan-auth-field-label\">手机号或邮箱</span><input name=\"email\" type=\"text\" autocomplete=\"username\" maxlength=\"254\" placeholder=\"请输入手机号\"></label>\n    <div class=\"qikan-auth-password-group\">\n     <label><span class=\"qikan-auth-field-label\">密码</span>\n   <span class=\"qikan-auth-password\"><input name=\"password\" type=\"password\" autocomplete=\"current-password\" maxlength=\"128\" placeholder=\"密码\">\n   <button type=\"button\" data-auth-password=\"\" aria-label=\"显示密码\" aria-pressed=\"false\"><img src=\"assets/auth/password-visibility.svg\" alt=\"\" loading=\"lazy\"></button></span></label>\n     <button class=\"qikan-auth-text-action\" type=\"button\" data-auth-mode=\"reset\">忘记密码？</button>\n    </div>\n    \n    \n    <button class=\"qikan-auth-submit\" type=\"submit\">立即登录</button>\n   </form>\n   <div class=\"qikan-auth-other\"><p>其他方式登录</p><div class=\"qikan-auth-providers\">\n    <button type=\"button\" data-auth-mode=\"wechat\" aria-label=\"微信登录\"><img src=\"assets/auth/wechat.svg\" alt=\"\" loading=\"lazy\"></button>\n    <button type=\"button\" data-auth-mode=\"qq\" aria-label=\"QQ 登录\"><img src=\"assets/auth/qq.svg\" alt=\"\" loading=\"lazy\"></button>\n   </div></div>\n   </div></dialog>"
  },
  {
    "id": "register",
    "title": "注册",
    "group": "账号",
    "when": "登录弹窗切换到「注册」",
    "use": "填写手机号、两种验证码和两次密码，勾选协议后注册。",
    "html": "<dialog class=\"club-account-dialog qikan-auth-dialog qikan-auth-styled qikan-auth-register\" aria-labelledby=\"qikan-auth-title\" open=\"\"><button type=\"button\" class=\"qikan-auth-close\" aria-label=\"关闭账号弹窗\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button><div data-auth-content=\"\"><img class=\"qikan-auth-brand\" src=\"assets/longyuan-home/longyuan-logo-v2.png\" alt=\"龙源期刊网\" width=\"98\" height=\"32\" loading=\"lazy\"><h2 id=\"qikan-auth-title\" tabindex=\"-1\">注册</h2><p class=\"qikan-auth-description\">开始使用你的阅读空间</p>\n   <div class=\"qikan-auth-tabs\" role=\"group\" aria-label=\"账号操作\">\n    <button type=\"button\" data-auth-mode=\"login\" aria-pressed=\"false\">登录</button>\n    <button type=\"button\" data-auth-mode=\"register\" aria-pressed=\"true\">注册</button></div>\n   <form class=\"qikan-auth-form\" novalidate=\"\">\n    <label><span class=\"qikan-auth-field-label\">手机号</span><input name=\"phone\" type=\"tel\" autocomplete=\"tel\" placeholder=\"请输入手机号\"></label>\n     <div class=\"qikan-auth-code-row\">\n      <label><span class=\"qikan-auth-field-label\">图形验证码</span><input name=\"captcha\" autocomplete=\"off\" placeholder=\"图形验证码\"></label>\n      <button type=\"button\" class=\"qikan-auth-captcha\" data-auth-captcha=\"\" aria-label=\"刷新图形验证码，当前为 0323\">0323</button>\n     </div>\n     <div class=\"qikan-auth-code-row\">\n      <label><span class=\"qikan-auth-field-label\">验证码</span><input name=\"sms\" inputmode=\"numeric\" autocomplete=\"one-time-code\" placeholder=\"请输入验证码\"></label>\n      <button type=\"button\" class=\"qikan-auth-send\" data-auth-sms=\"\">发送验证码</button>\n     </div>\n    <div class=\"qikan-auth-password-group\">\n     <label><span class=\"qikan-auth-field-label\">密码</span>\n   <span class=\"qikan-auth-password\"><input name=\"password\" type=\"password\" autocomplete=\"new-password\" maxlength=\"128\" placeholder=\"密码\">\n   <button type=\"button\" data-auth-password=\"\" aria-label=\"显示密码\" aria-pressed=\"false\"><img src=\"assets/auth/password-visibility.svg\" alt=\"\" loading=\"lazy\"></button></span></label>\n     \n    </div>\n    <label><span class=\"qikan-auth-field-label\">重复密码</span>\n   <span class=\"qikan-auth-password\"><input name=\"confirm\" type=\"password\" autocomplete=\"new-password\" maxlength=\"128\" placeholder=\"重复密码\">\n   <button type=\"button\" data-auth-password=\"\" aria-label=\"显示重复密码\" aria-pressed=\"false\"><img src=\"assets/auth/password-visibility.svg\" alt=\"\" loading=\"lazy\"></button></span></label>\n    <div class=\"qikan-auth-terms\">\n     <label><input type=\"checkbox\" name=\"agreement\" required=\"\" aria-describedby=\"auth-agreement-error\" value=\"on\"><span>我已阅读并同意<a target=\"_blank\" rel=\"noopener\">《龙源期刊网注册协议》</a>和<span class=\"qikan-privacy-title\">《隐私政策》</span></span></label>\n     \n    </div>\n    <button class=\"qikan-auth-submit\" type=\"submit\">立即注册</button>\n   </form>\n   \n   </div></dialog>"
  },
  {
    "id": "reset",
    "title": "重设密码",
    "group": "账号",
    "when": "登录页点击「忘记密码」",
    "use": "填写邮箱并确认新密码，保存后返回登录。",
    "html": "<dialog class=\"club-account-dialog qikan-auth-dialog qikan-auth-styled qikan-auth-reset\" aria-labelledby=\"qikan-auth-title\" open=\"\"><button type=\"button\" class=\"qikan-auth-close\" aria-label=\"关闭账号弹窗\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button><div data-auth-content=\"\"><img class=\"qikan-auth-brand\" src=\"assets/longyuan-home/longyuan-logo-v2.png\" alt=\"龙源期刊网\" width=\"98\" height=\"32\" loading=\"lazy\"><h2 id=\"qikan-auth-title\" tabindex=\"-1\">重设密码</h2><p class=\"qikan-auth-description\">设置新的登录密码</p>\n   \n   <form class=\"qikan-auth-form\" novalidate=\"\">\n    <label><span class=\"qikan-auth-field-label\">邮箱</span><input name=\"email\" type=\"email\" autocomplete=\"username\" maxlength=\"254\" placeholder=\"请输入邮箱\"></label>\n    <div class=\"qikan-auth-password-group\">\n     <label><span class=\"qikan-auth-field-label\">新密码</span>\n   <span class=\"qikan-auth-password\"><input name=\"password\" type=\"password\" autocomplete=\"new-password\" maxlength=\"128\" placeholder=\"新密码\">\n   <button type=\"button\" data-auth-password=\"\" aria-label=\"显示新密码\" aria-pressed=\"false\"><img src=\"assets/auth/password-visibility.svg\" alt=\"\" loading=\"lazy\"></button></span></label>\n     \n    </div>\n    <label><span class=\"qikan-auth-field-label\">确认密码</span>\n   <span class=\"qikan-auth-password\"><input name=\"confirm\" type=\"password\" autocomplete=\"new-password\" maxlength=\"128\" placeholder=\"确认新密码\">\n   <button type=\"button\" data-auth-password=\"\" aria-label=\"显示确认密码\" aria-pressed=\"false\"><img src=\"assets/auth/password-visibility.svg\" alt=\"\" loading=\"lazy\"></button></span></label>\n    \n    <button class=\"qikan-auth-submit\" type=\"submit\">保存新密码</button>\n   </form>\n   \n   <button class=\"qikan-auth-text-action qikan-auth-return\" type=\"button\" data-auth-mode=\"login\">返回登录</button></div></dialog>"
  },
  {
    "id": "wechat",
    "title": "微信登录",
    "group": "账号",
    "when": "登录页选择微信",
    "use": "扫码后继续登录，也可返回账号登录。",
    "html": "<dialog class=\"club-account-dialog qikan-auth-dialog qikan-auth-styled\" aria-labelledby=\"qikan-auth-title\" open=\"\"><button type=\"button\" class=\"qikan-auth-close\" aria-label=\"关闭账号弹窗\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button><div data-auth-content=\"\"><img class=\"qikan-auth-brand\" src=\"assets/longyuan-home/longyuan-logo-v2.png\" alt=\"龙源期刊网\" width=\"98\" height=\"32\" loading=\"lazy\"><h2 id=\"qikan-auth-title\" tabindex=\"-1\">微信登录</h2><p class=\"qikan-auth-description\">使用微信扫一扫登录</p><div class=\"qikan-auth-provider-flow\">\n    <img class=\"qikan-auth-qr\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"微信登录二维码\" loading=\"lazy\">\n    <button class=\"qikan-auth-submit\" type=\"button\" data-auth-provider=\"continue\">继续登录</button>\n    <button class=\"qikan-auth-text-action qikan-auth-return\" type=\"button\" data-auth-mode=\"login\">返回登录</button>\n   </div></div></dialog>"
  },
  {
    "id": "qq",
    "title": "QQ 登录",
    "group": "账号",
    "when": "登录页选择 QQ",
    "use": "确认使用 QQ 登录，或返回切换登录方式。",
    "html": "<dialog class=\"club-account-dialog qikan-auth-dialog qikan-auth-styled\" aria-labelledby=\"qikan-auth-title\" open=\"\"><button type=\"button\" class=\"qikan-auth-close\" aria-label=\"关闭账号弹窗\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button><div data-auth-content=\"\"><img class=\"qikan-auth-brand\" src=\"assets/longyuan-home/longyuan-logo-v2.png\" alt=\"龙源期刊网\" width=\"98\" height=\"32\" loading=\"lazy\"><h2 id=\"qikan-auth-title\" tabindex=\"-1\">QQ 登录</h2><p class=\"qikan-auth-description\">使用 QQ 登录龙源期刊网</p><div class=\"qikan-auth-provider-flow\">\n    <span class=\"qikan-auth-provider-mark\"><img src=\"assets/auth/qq.svg\" alt=\"\" loading=\"lazy\"></span>\n    <button class=\"qikan-auth-submit\" type=\"button\" data-auth-provider=\"continue\">继续登录</button>\n    <button class=\"qikan-auth-text-action qikan-auth-return\" type=\"button\" data-auth-mode=\"login\">返回登录</button>\n   </div></div></dialog>"
  },
  {
    "id": "invite",
    "title": "首次开通会员",
    "group": "会员与额度",
    "when": "已登录、从未开通过会员，尝试消费或充值",
    "use": "去会员页选择方案。曾付费但已过期的用户仍可充值。",
    "html": "<dialog class=\"dsu-member-invite\" aria-labelledby=\"dsu-invite-title\" aria-describedby=\"dsu-invite-rule\" open=\"\">\n    <button type=\"button\" aria-label=\"关闭\" class=\"dsu-invite-close\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button>\n    <div class=\"invite-art\" aria-hidden=\"true\">\n      <img alt=\"\" decoding=\"async\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/f0/f0212d5e2751d36c5176636f70de01603c6d86fcc5b7a8ca5adb0a070217d84d.webp\" loading=\"lazy\">\n    </div>\n    <h2 id=\"dsu-invite-title\" tabindex=\"-1\">请先开通期刊网会员</h2>\n    <p id=\"dsu-invite-rule\">首次开通后，才能使用或充值 DSU 额度。</p>\n    <section aria-label=\"月度会员权益\">\n      <div>月度会员每月可用 <strong>300 DSU</strong></div>\n      <ul>\n        <li><b>阅读</b>解锁单篇文章，阅读整期杂志</li>\n        <li><b>搜索</b>从期刊中查找可信来源</li>\n        <li><b>问答</b>向可信 AI 提问或追问</li>\n      </ul>\n    </section>\n    <a>去开通会员</a></dialog>"
  },
  {
    "id": "plan",
    "title": "开通会员",
    "group": "会员与额度",
    "when": "会员页选定月度或年度方案",
    "use": "核对价格、额度、有效期及续费方式，选择支付渠道。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">月度会员</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>会员额度</dt><dd>300 DSU</dd></div>\n    <div><dt>有效期</dt><dd>1个月</dd></div>\n    <div><dt>续费方式</dt><dd>到期后按需续订</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥99.00</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <fieldset class=\"mh-payment-tabs\" aria-label=\"选择支付方式\">\n      <label>\n        <input type=\"radio\" name=\"provider\" value=\"wechat\" aria-label=\"微信支付\">\n        <span>微信</span>\n      </label><label>\n        <input type=\"radio\" name=\"provider\" value=\"alipay\" aria-label=\"支付宝支付\" checked=\"\">\n        <span>支付宝</span>\n      </label>\n    </fieldset>\n    <button type=\"submit\" class=\"mh-membership-code\" data-membership-code=\"\" aria-label=\"扫码支付\"><img src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"支付宝支付二维码\" loading=\"lazy\"></button>\n    <p class=\"mh-qr-status\"><span data-qr-status=\"\">25 秒后二维码失效，</span><button type=\"button\" data-qr-refresh=\"\">刷新</button></p>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "renew",
    "title": "会员续费",
    "group": "会员与额度",
    "when": "会员与 DSU 页面点击续费",
    "use": "核对已有方案和续费规则后支付。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">连续包月</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>会员额度</dt><dd>300 DSU</dd></div>\n    <div><dt>有效期</dt><dd>1个月</dd></div>\n    <div><dt>续费方式</dt><dd>到期自动续费，可在 DSU 账户取消</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥89.00</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <fieldset class=\"mh-payment-tabs\" aria-label=\"选择支付方式\">\n      <label>\n        <input type=\"radio\" name=\"provider\" value=\"wechat\" aria-label=\"微信支付\">\n        <span>微信</span>\n      </label><label>\n        <input type=\"radio\" name=\"provider\" value=\"alipay\" aria-label=\"支付宝支付\" checked=\"\">\n        <span>支付宝</span>\n      </label>\n    </fieldset>\n    <button type=\"submit\" class=\"mh-membership-code\" data-membership-code=\"\" aria-label=\"扫码支付\"><img src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"支付宝支付二维码\" loading=\"lazy\"></button>\n    <p class=\"mh-qr-status\"><span data-qr-status=\"\">25 秒后二维码失效，</span><button type=\"button\" data-qr-refresh=\"\">刷新</button></p>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "topup",
    "title": "充值 DSU",
    "group": "会员与额度",
    "when": "曾开通过会员，在账户点击充值",
    "use": "选择预设金额，最低 100 DSU，选择渠道后扫码。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">充值 DSU</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>订单</dt><dd>DSU 额度</dd></div>\n    \n    <div><dt>到账额度</dt><dd data-recharge-credit=\"\">100 DSU</dd></div>\n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥100.00</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    <fieldset class=\"mh-recharge-options\">\n      <legend>选择额度</legend>\n      <div class=\"mh-recharge-presets\">\n        <label><input type=\"radio\" name=\"rechargeTier\" value=\"100\" checked=\"\"><span><strong>100 DSU</strong><small>¥100.00</small></span></label><label><input type=\"radio\" name=\"rechargeTier\" value=\"200\"><span><strong>200 DSU</strong><small>¥200.00</small></span></label><label><input type=\"radio\" name=\"rechargeTier\" value=\"500\"><span><strong>500 DSU</strong><small>¥500.00</small></span></label>\n        <label><input type=\"radio\" name=\"rechargeTier\" value=\"custom\"><span>其他</span></label>\n      </div>\n    </fieldset>\n    \n    <fieldset class=\"mh-payment-tabs\" aria-label=\"选择支付方式\">\n      <label>\n        <input type=\"radio\" name=\"provider\" value=\"100\" aria-label=\"微信支付\">\n        <span>微信</span>\n      </label><label>\n        <input type=\"radio\" name=\"provider\" value=\"wechat\" aria-label=\"支付宝支付\" checked=\"\">\n        <span>支付宝</span>\n      </label>\n    </fieldset>\n    <button type=\"submit\" class=\"mh-membership-code\" data-membership-code=\"\" aria-label=\"扫码支付\"><img src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"支付宝支付二维码\" loading=\"lazy\"></button>\n    <p class=\"mh-qr-status\"><span data-qr-status=\"\">25 秒后二维码失效，</span><button type=\"button\" data-qr-refresh=\"\">刷新</button></p>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "custom",
    "title": "自定义充值",
    "group": "会员与额度",
    "when": "充值窗口选择「其他」",
    "use": "填写 100 至 1,000,000 之间的整数，核对到账额度。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">充值 DSU</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>订单</dt><dd>DSU 额度</dd></div>\n    \n    <div><dt>到账额度</dt><dd data-recharge-credit=\"\">100 DSU</dd></div>\n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥100.00</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    <fieldset class=\"mh-recharge-options\">\n      <legend>选择额度</legend>\n      <div class=\"mh-recharge-presets\">\n        <label><input type=\"radio\" name=\"rechargeTier\" value=\"100\"><span><strong>100 DSU</strong><small>¥100.00</small></span></label><label><input type=\"radio\" name=\"rechargeTier\" value=\"200\"><span><strong>200 DSU</strong><small>¥200.00</small></span></label><label><input type=\"radio\" name=\"rechargeTier\" value=\"500\"><span><strong>500 DSU</strong><small>¥500.00</small></span></label>\n        <label><input type=\"radio\" name=\"rechargeTier\" value=\"custom\" checked><span>其他</span></label>\n      </div>\n    </fieldset>\n    <label class=\"mh-payment-amount\"><span><input type=\"text\" name=\"amount\" aria-label=\"充值额度\" value=\"100\" inputmode=\"numeric\" autocomplete=\"off\"> DSU</span></label>\n    <fieldset class=\"mh-payment-tabs\" aria-label=\"选择支付方式\">\n      <label>\n        <input type=\"radio\" name=\"provider\" value=\"wechat\" aria-label=\"微信支付\">\n        <span>微信</span>\n      </label><label>\n        <input type=\"radio\" name=\"provider\" value=\"alipay\" aria-label=\"支付宝支付\">\n        <span>支付宝</span>\n      </label>\n    </fieldset>\n    <button type=\"submit\" class=\"mh-membership-code\" data-membership-code=\"\" aria-label=\"扫码支付\"><img src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"支付宝支付二维码\" loading=\"lazy\"></button>\n    <p class=\"mh-qr-status\"><span data-qr-status=\"\">25 秒后二维码失效，</span><button type=\"button\" data-qr-refresh=\"\">刷新</button></p>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "limit",
    "title": "每月消费上限",
    "group": "会员与额度",
    "when": "账户中管理充值余额，设置消费上限",
    "use": "仅限制当月充值余额支出。填 0 禁用支出，留空不限。",
    "html": "<dialog class=\"dsu-dialog\" aria-labelledby=\"dsu-dialog-title\" open=\"\"><form class=\"dsu-settings-form\" novalidate=\"\">\n      <header><h2 id=\"dsu-dialog-title\">设置每月消费上限</h2><p class=\"dsu-dialog-message\">上限只适用于当月从充值余额扣除的费用。</p></header>\n      <div class=\"dsu-dialog-field\">\n        <label for=\"dsu-settings-value\">消费上限</label>\n        <div class=\"dsu-number-field\">\n          <input id=\"dsu-settings-value\" type=\"number\" inputmode=\"numeric\" name=\"limit\" min=\"0\" max=\"1000000\" step=\"1\" value=\"\" placeholder=\"不限\" aria-describedby=\"dsu-dialog-field-hint dsu-dialog-status\">\n          <span aria-hidden=\"true\">DSU</span>\n        </div>\n        <p id=\"dsu-dialog-field-hint\">留空表示不限</p>\n      </div>\n      <p id=\"dsu-dialog-status\" role=\"status\" class=\"dsu-error\"></p>\n      <footer class=\"dsu-dialog-actions\">\n        \n        <button type=\"button\" class=\"dsu-button\" data-cancel=\"\">取消</button>\n        <button type=\"submit\" class=\"dsu-button dsu-primary\">保存上限</button>\n      </footer></form></dialog>"
  },
  {
    "id": "cancel",
    "title": "取消自动续订",
    "group": "会员与额度",
    "when": "自动续费会员点击取消订阅",
    "use": "确认后停止下一期续费，本期剩余额度可用到期。",
    "html": "<dialog class=\"dsu-dialog\" aria-labelledby=\"dsu-dialog-title\" open=\"\"><form class=\"dsu-settings-form\" novalidate=\"\">\n      <header><h2 id=\"dsu-dialog-title\">取消订阅</h2><p class=\"dsu-dialog-message\">本期剩余额度可用至到期，到期后停止续订。</p></header>\n      \n      <p id=\"dsu-dialog-status\" role=\"status\" class=\"dsu-error\"></p>\n      <footer class=\"dsu-dialog-actions\">\n        \n        <button type=\"button\" class=\"dsu-button\" data-cancel=\"\">取消</button>\n        <button type=\"submit\" class=\"dsu-button dsu-primary\">确认取消订阅</button>\n      </footer></form></dialog>"
  },
  {
    "id": "issue",
    "title": "单期购买",
    "group": "购买与支付",
    "when": "杂志详情点击「购买本期」，额度充足",
    "use": "核对刊名、期数和价格，确认支付后解锁本期。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">单期购买</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>购买内容</dt><dd>第一财经 2026年09期</dd></div><div><dt>有效期</dt><dd>永久有效</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">48 DSU</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">300 DSU 可用</strong></div>\n      <button class=\"dsu-button dsu-primary\" type=\"submit\">确认支付</button>\n      \n    </div>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "low",
    "title": "单期额度不足",
    "group": "购买与支付",
    "when": "购买本期时可用 DSU 不足",
    "use": "前往购买额度或会员，再回来购买。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">单期购买</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>购买内容</dt><dd>第一财经 2026年09期</dd></div><div><dt>有效期</dt><dd>永久有效</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">48 DSU</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">0 DSU 可用</strong></div>\n      \n      <a class=\"dsu-button dsu-primary\" data-publication-recovery=\"\">购买额度或会员</a>\n    </div>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "annual",
    "title": "全年订购",
    "group": "购买与支付",
    "when": "杂志主页点击全年订购，额度充足",
    "use": "检查订购起止日期，确认后扣除 DSU。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">期刊订购</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>购买内容</dt><dd>第一财经</dd></div><div><dt>有效期</dt><dd>2026.12.30–2027.12.30</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">188 DSU</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">300 DSU 可用</strong></div>\n      <button class=\"dsu-button dsu-primary\" type=\"submit\">确认支付</button>\n      \n    </div>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "annualLow",
    "title": "订购额度不足",
    "group": "购买与支付",
    "when": "全年订购时可用额度低于年价",
    "use": "先补充额度，再重新发起订购。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">期刊订购</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>购买内容</dt><dd>第一财经</dd></div><div><dt>有效期</dt><dd>2026.12.30–2027.12.30</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">188 DSU</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">0 DSU 可用</strong></div>\n      \n      <a class=\"dsu-button dsu-primary\" data-publication-recovery=\"\">购买额度或会员</a>\n    </div>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "article",
    "title": "单篇额度不足",
    "group": "购买与支付",
    "when": "单篇解锁扣费失败时",
    "use": "前往补充额度。额度充足时直接解锁，每篇 1 DSU。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">文章购买</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">0 DSU 可用</strong></div>\n      \n      <a class=\"dsu-button dsu-primary\" data-publication-recovery=\"\">购买额度或会员</a>\n    </div>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "wechatPay",
    "title": "切换到微信支付",
    "group": "购买与支付",
    "when": "会员订单选择微信",
    "use": "切换渠道会刷新付款码，核对金额后扫码。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">月度会员</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>会员额度</dt><dd>300 DSU</dd></div>\n    <div><dt>有效期</dt><dd>1个月</dd></div>\n    <div><dt>续费方式</dt><dd>到期后按需续订</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥99.00</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <fieldset class=\"mh-payment-tabs\" aria-label=\"选择支付方式\">\n      <label>\n        <input type=\"radio\" name=\"provider\" value=\"wechat\" checked aria-label=\"微信支付\">\n        <span>微信</span>\n      </label><label>\n        <input type=\"radio\" name=\"provider\" value=\"alipay\" aria-label=\"支付宝支付\">\n        <span>支付宝</span>\n      </label>\n    </fieldset>\n    <button type=\"submit\" class=\"mh-membership-code\" data-membership-code=\"\" aria-label=\"扫码支付\"><img src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"微信支付二维码\" loading=\"lazy\"></button>\n    <p class=\"mh-qr-status\"><span data-qr-status=\"\">25 秒后二维码失效，</span><button type=\"button\" data-qr-refresh=\"\">刷新</button></p>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "expired",
    "title": "二维码失效",
    "group": "购买与支付",
    "when": "支付二维码展示满 25 秒",
    "use": "点击刷新重新生成，过期码不可提交。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">月度会员</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>会员额度</dt><dd>300 DSU</dd></div>\n    <div><dt>有效期</dt><dd>1个月</dd></div>\n    <div><dt>续费方式</dt><dd>到期后按需续订</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥99.00</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <fieldset class=\"mh-payment-tabs\" aria-label=\"选择支付方式\">\n      <label>\n        <input type=\"radio\" name=\"provider\" value=\"wechat\" aria-label=\"微信支付\">\n        <span>微信</span>\n      </label><label>\n        <input type=\"radio\" name=\"provider\" value=\"alipay\" aria-label=\"支付宝支付\" checked=\"\">\n        <span>支付宝</span>\n      </label>\n    </fieldset>\n    <button type=\"submit\" class=\"mh-membership-code is-expired\" data-membership-code=\"\" aria-label=\"扫码支付\" disabled=\"\"><img src=\"https://kasparelr.github.io/agentui-shared-images/objects/17/17e9295410354db62acca0d17bb01af04b3184d4d7c04e1167d4a3a49152df18.png\" alt=\"支付宝支付二维码\" loading=\"lazy\"></button>\n    <p class=\"mh-qr-status\"><span data-qr-status=\"\">二维码已失效，</span><button type=\"button\" data-qr-refresh=\"\">刷新</button></p>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "error",
    "title": "订单提交失败",
    "group": "购买与支付",
    "when": "提交时账号切换等异常",
    "use": "在原订单中查看错误，核对账户后重新提交。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">单期购买</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   <dl class=\"mh-order-summary\">\n    <div><dt>购买内容</dt><dd>第一财经 2026年09期</dd></div><div><dt>有效期</dt><dd>永久有效</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">48 DSU</strong></dd></div>\n   </dl>\n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">300 DSU 可用</strong></div>\n      <button class=\"dsu-button dsu-primary\" type=\"submit\">确认支付</button>\n      \n    </div>\n    <p role=\"alert\" data-payment-error=\"\">账号已切换，请重新提交订单。</p>\n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "failure",
    "title": "支付失败",
    "group": "购买与支付",
    "when": "独立支付失败演示页",
    "use": "查看失败提示，返回后重新发起支付。此页为结果样例。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout has-payment-success\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">支付结果</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付结果\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   <section data-payment-step=\"failure\">\n    <img class=\"mh-success-art\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/01/01c55dbd10892cc3f2fe5be145ea8b6b5afd6c85f30833c4ad5fff5d9c08114a.webp\" width=\"160\" height=\"160\" alt=\"\" loading=\"lazy\">\n    <h3 tabindex=\"-1\">支付失败</h3>\n    <p data-payment-receipt=\"\">请确认支付方式可用，再重新发起支付。</p>\n    <button type=\"button\" class=\"qikan-checkout-button is-primary mh-membership-return\" data-payment-action=\"done\">返回</button>\n   </section></dialog>"
  },
  {
    "id": "memberOK",
    "title": "会员开通成功",
    "group": "购买与支付",
    "when": "会员订单支付成功",
    "use": "核对价格与方案，返回 DSU 账户查看权益。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout has-payment-success\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">月度会员</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付结果\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   \n   \n   <section data-payment-step=\"success\">\n    <img class=\"mh-success-art\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/27/2719458acc3afe6901c276fab1b6489143424c43bcab2d29e21c3629c128b829.jpg\" width=\"160\" height=\"160\" alt=\"\" loading=\"lazy\">\n    <h3 tabindex=\"-1\">会员开通成功</h3>\n    <p data-payment-receipt=\"\"><span data-paid-provider=\"\">支付宝支付</span><strong data-paid-amount=\"\">¥99.00</strong></p>\n    <dl class=\"mh-order-summary\">\n    <div><dt>会员额度</dt><dd>300 DSU</dd></div>\n    <div><dt>有效期</dt><dd>1个月</dd></div>\n    <div><dt>续费方式</dt><dd>到期后按需续订</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥99.00</strong></dd></div>\n   </dl><button type=\"button\" class=\"qikan-checkout-button is-primary mh-membership-return\" data-payment-action=\"done\">返回</button>\n   </section></dialog>"
  },
  {
    "id": "renewOK",
    "title": "续费成功",
    "group": "购买与支付",
    "when": "会员续费支付完成",
    "use": "核对续费订单，返回账户查看有效期。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout has-payment-success\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">月度会员</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付结果\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   \n   \n   <section data-payment-step=\"success\">\n    <img class=\"mh-success-art\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/27/2719458acc3afe6901c276fab1b6489143424c43bcab2d29e21c3629c128b829.jpg\" width=\"160\" height=\"160\" alt=\"\" loading=\"lazy\">\n    <h3 tabindex=\"-1\">续费成功</h3>\n    <p data-payment-receipt=\"\"><span data-paid-provider=\"\">支付宝支付</span><strong data-paid-amount=\"\">¥99.00</strong></p>\n    <dl class=\"mh-order-summary\">\n    <div><dt>会员额度</dt><dd>300 DSU</dd></div>\n    <div><dt>有效期</dt><dd>1个月</dd></div>\n    <div><dt>续费方式</dt><dd>到期后按需续订</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥99.00</strong></dd></div>\n   </dl><button type=\"button\" class=\"qikan-checkout-button is-primary mh-membership-return\" data-payment-action=\"done\">返回</button>\n   </section></dialog>"
  },
  {
    "id": "rechargeOK",
    "title": "充值成功",
    "group": "购买与支付",
    "when": "DSU 充值支付完成",
    "use": "核对支付渠道和到账额度，返回账户查看余额。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout has-payment-success\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">充值 DSU</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付结果\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   \n   \n   <section data-payment-step=\"success\">\n    <img class=\"mh-success-art\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/27/2719458acc3afe6901c276fab1b6489143424c43bcab2d29e21c3629c128b829.jpg\" width=\"160\" height=\"160\" alt=\"\" loading=\"lazy\">\n    <h3 tabindex=\"-1\">充值成功</h3>\n    <p data-payment-receipt=\"\"><span data-paid-provider=\"\">支付宝支付</span><strong data-paid-amount=\"\">¥100.00</strong></p>\n    <dl class=\"mh-order-summary\">\n    <div><dt>订单</dt><dd>DSU 额度</dd></div>\n    \n    <div><dt>到账额度</dt><dd data-recharge-credit=\"\">100 DSU</dd></div>\n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">¥100.00</strong></dd></div>\n   </dl><button type=\"button\" class=\"qikan-checkout-button is-primary mh-membership-return\" data-payment-action=\"done\">返回</button>\n   </section></dialog>"
  },
  {
    "id": "paid",
    "title": "购刊成功",
    "group": "购买与支付",
    "when": "单期或全年订单扣款成功",
    "use": "核对购买明细，返回继续阅读。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout has-payment-success\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">单期购买</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付结果\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   \n   \n   <section data-payment-step=\"success\">\n    <img class=\"mh-success-art\" src=\"https://kasparelr.github.io/agentui-shared-images/objects/27/2719458acc3afe6901c276fab1b6489143424c43bcab2d29e21c3629c128b829.jpg\" width=\"160\" height=\"160\" alt=\"\" loading=\"lazy\">\n    <h3 tabindex=\"-1\">支付成功</h3>\n    <p data-payment-receipt=\"\"><span data-paid-provider=\"\">DSU 支付</span><strong data-paid-amount=\"\">48 DSU</strong></p>\n    <dl class=\"mh-order-summary\">\n    <div><dt>购买内容</dt><dd>第一财经 2026年09期</dd></div><div><dt>有效期</dt><dd>永久有效</dd></div>\n    \n    <div><dt>应付金额</dt><dd><strong data-order-total=\"\">48 DSU</strong></dd></div>\n   </dl><button type=\"button\" class=\"qikan-checkout-button is-primary mh-membership-return\" data-payment-action=\"done\">返回</button>\n   </section></dialog>"
  },
  {
    "id": "ai",
    "title": "可信扣费确认",
    "group": "可信与问答",
    "when": "提问、追问、重新生成或深度搜索，余额充足",
    "use": "每次 1 DSU。勾选后自动扣费，默认不勾选。",
    "html": "<div class=\"ai-cost-prompt\">\n    <button type=\"button\" data-ai-cost-cancel=\"\" aria-label=\"关闭\" title=\"关闭\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button>\n    <div class=\"ai-cost-copy\">\n     <span class=\"ai-cost-title\">每次 1 DSU</span>\n     <span>提问、追问、重新生成、深度搜索同价。</span>\n     <span class=\"ai-cost-balance\">当前可用 300 DSU</span>\n     <label class=\"ai-cost-choice\"><input type=\"checkbox\" data-ai-remember=\"\" value=\"on\"><span>以后自动扣费，不再确认</span></label>\n     \n    </div>\n    <div class=\"ai-cost-actions\">\n     <button type=\"button\" data-ai-cost-confirm=\"\">确认</button>\n    </div>\n   </div>"
  },
  {
    "id": "aiLow",
    "title": "可信额度不足",
    "group": "可信与问答",
    "when": "可用额度不足 1 DSU",
    "use": "点击购买补充额度，不提供自动扣费选项。",
    "html": "<div class=\"ai-cost-prompt\">\n    <button type=\"button\" data-ai-cost-cancel=\"\" aria-label=\"关闭\" title=\"关闭\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button>\n    <div class=\"ai-cost-copy\">\n     <span class=\"ai-cost-title\">每次 1 DSU</span>\n     <span>提问、追问、重新生成、深度搜索同价。</span>\n     <span class=\"ai-cost-balance\">额度不足，请充值</span>\n     \n     \n    </div>\n    <div class=\"ai-cost-actions\">\n     <a>购买</a>\n    </div>\n   </div>"
  },
  {
    "id": "ask",
    "title": "阅读向导扣费",
    "group": "可信与问答",
    "when": "阅读向导提交 AI 问题，额度充足",
    "use": "确认后扣 1 DSU 并提问，取消不扣费。",
    "html": "<dialog class=\"dsu-dialog\" aria-labelledby=\"dsu-dialog-title\" open=\"\"><form class=\"dsu-settings-form\" novalidate=\"\">\n      <header><h2 id=\"dsu-dialog-title\">确认问答消耗</h2><p class=\"dsu-dialog-message\">提问、追问、重新生成或深度搜索，每次固定扣除 1 DSU。当前可用 300 DSU。</p></header>\n      \n      <p id=\"dsu-dialog-status\" role=\"status\" class=\"dsu-error\"></p>\n      <footer class=\"dsu-dialog-actions\">\n        \n        <button type=\"button\" class=\"dsu-button\" data-cancel=\"\">取消</button>\n        <button type=\"submit\" class=\"dsu-button dsu-primary\">确认提问</button>\n      </footer></form></dialog>"
  },
  {
    "id": "askLow",
    "title": "阅读向导额度不足",
    "group": "可信与问答",
    "when": "阅读向导提交 AI 问题，余额不足",
    "use": "点继续查看补充额度入口，取消则结束。",
    "html": "<dialog class=\"dsu-dialog\" aria-labelledby=\"dsu-dialog-title\" open=\"\"><form class=\"dsu-settings-form\" novalidate=\"\">\n      <header><h2 id=\"dsu-dialog-title\">AI 问答额度不足</h2><p class=\"dsu-dialog-message\">提问、追问、重新生成或深度搜索，每次固定扣除 1 DSU。当前可用 0 DSU。</p></header>\n      \n      <p id=\"dsu-dialog-status\" role=\"status\" class=\"dsu-error\"></p>\n      <footer class=\"dsu-dialog-actions\">\n        \n        <button type=\"button\" class=\"dsu-button\" data-cancel=\"\">取消</button>\n        <button type=\"submit\" class=\"dsu-button dsu-primary\">继续</button>\n      </footer></form></dialog>"
  },
  {
    "id": "supplement",
    "title": "补充问答额度",
    "group": "可信与问答",
    "when": "问答额度不足后选择继续",
    "use": "跳转购买额度或开通会员。",
    "html": "<dialog class=\"qikan-checkout qikan-membership-checkout qikan-dsu-checkout\" aria-labelledby=\"qikan-checkout-title\" open=\"\">\n   \n   <div class=\"mh-dialog-head\"><h2 id=\"qikan-checkout-title\">补充问答额度</h2>\n    <form method=\"dialog\"><button aria-label=\"关闭支付\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></form>\n   </div>\n   \n   <form data-payment-step=\"choose\">\n    \n    <div class=\"mh-dsu-payment\">\n      <div><span>账户余额</span><strong data-publication-balance=\"\">0 DSU 可用</strong></div>\n      \n      <a class=\"dsu-button dsu-primary\" data-publication-recovery=\"\">购买额度或会员</a>\n    </div>\n    \n    \n   </form>\n   \n   </dialog>"
  },
  {
    "id": "sources",
    "title": "信源列表",
    "group": "可信与问答",
    "when": "可信报告打开全部信源",
    "use": "搜索来源，或仅查看文中引用的信源。",
    "html": "<dialog class=\"kr-dialog wk-sources\" aria-label=\"信源列表\" open=\"\"><header>\n    <div class=\"wk-heading\">\n     <h2>信源列表</h2>\n     <div class=\"wk-count\"><span>共 40 个信源</span><span>文中引用 4 个</span></div>\n    </div>\n    <div class=\"wk-tools\">\n     <label><input type=\"checkbox\" checked=\"\" value=\"on\">仅显示文中引用</label>\n     <button class=\"wk-close\" aria-label=\"关闭信源列表\"><i aria-hidden=\"true\" class=\"iconfont icon-Close\"></i></button>\n    </div>\n   </header>\n   <div class=\"wk-list\">\n    <article class=\"kr-citation\" data-cited=\"true\" style=\"grid-row-end: span 255;\"><div class=\"kr-origin\"><b>1</b><i class=\"wk-site iconfont icon-btnj\"></i>m.sohu.com</div>\n   <button class=\"kr-title\" data-read=\"0\">七大车企业绩拆解：销量不再决定利润，出海与高端化成“新引擎”</button>\n   <p>将七家车企的销量与利润放在一起看，出海和高端车型的贡献是理解盈利差异的两个切入点。</p>\n   \n   <div class=\"kr-preview-foot\"><small>网页</small><button class=\"kr-full\" data-read=\"0\">打开原文</button></div></article>\n    <article class=\"kr-citation\" data-cited=\"true\" style=\"grid-row-end: span 283;\"><div class=\"kr-origin\"><b>2</b><i class=\"wk-site iconfont icon-btnj\"></i>finance.sina.com.cn</div>\n   <button class=\"kr-title\" data-read=\"1\">“增量不增利”压力显现 278家汽车行业上市公司年报透露供应链新考题</button>\n   <p>278 家汽车行业上市公司的年报显示，营收与归母净利润走势出现背离。整车厂的降价压力还会沿供应链传导。</p>\n   \n   <div class=\"kr-preview-foot\"><small>网页</small><button class=\"kr-full\" data-read=\"1\">打开原文</button></div></article>\n    <article class=\"kr-citation\" data-cited=\"true\" style=\"grid-row-end: span 177;\"><div class=\"kr-origin\"><b>3</b>龙源期刊数据集</div>\n   <button class=\"kr-title\" data-read=\"2\">2025年国产新能源汽车销量1649万辆</button>\n   \n   \n   <div class=\"kr-preview-foot\"><small>期刊文章</small><button class=\"kr-full\" data-read=\"2\">查看详情</button></div></article>\n    <article class=\"kr-citation\" data-cited=\"true\" style=\"grid-row-end: span 304;\"><div class=\"kr-origin\"><b>4</b>龙源期刊数据集</div>\n   <button class=\"kr-title\" data-read=\"3\">主流车企年度财报出炉，到底谁在真赚钱？</button>\n   <p>2025年，中国汽车行业全年销量达3400万辆，新能源渗透率突破50，产业发展迈上新台阶。然而在激烈市场竞争下，行业整体利润率仅4.1，偏低的盈利水平，已成为制约行业高质量发展的核心…</p>\n   <div class=\"kr-biblio\"><div>汽车纵横 · 2026年 · 第5期</div>热点追踪 · 马瑶 · 6584字</div>\n   <div class=\"kr-preview-foot\"><small>已精读</small><button class=\"kr-full\" data-read=\"3\">查看详情</button></div></article>\n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    \n    </div></dialog>"
  },
  {
    "id": "citation",
    "title": "文献详情",
    "group": "可信与问答",
    "when": "点击有站内正文的报告引用",
    "use": "侧栏阅读原文、复制内容。外部来源另开网页。",
    "html": "<aside class=\"kr-drawer\" aria-label=\"文献详情\"><header><span role=\"status\"></span><button class=\"btn-text\"><i aria-hidden=\"true\" class=\"iconfont icon-Copy\"></i>复制</button><button aria-label=\"关闭文献详情\"><i aria-hidden=\"true\" class=\"iconfont icon-Close\"></i></button></header>\n   <article class=\"kr-reader\">\n    <div class=\"kr-issue\"><strong>第一财经</strong><span>2026年 第9期</span></div>\n    <div class=\"kr-article-head\"><h2>市场退潮，新导演如何“上岸”</h2>\n     <div class=\"kr-meta\">邓依云、崔硕、侯安琪</div>\n    </div>\n    <div class=\"kr-prose\"><p>文献正文预览</p></div></article></aside>"
  },
  {
    "id": "table",
    "title": "放大数据表",
    "group": "可信与问答",
    "when": "报告中选择展开表格",
    "use": "在宽窗查看数据，关闭后返回报告。",
    "html": "<dialog class=\"kr-dialog kr-wide\" aria-label=\"数据表\" open=\"\"><header><strong>数据表</strong><button aria-label=\"关闭\"><i aria-hidden=\"true\" class=\"iconfont icon-Close\"></i></button></header><div class=\"wk-report\"><table><tbody><tr><th>指标</th><th>变化</th></tr><tr><td>销量</td><td>上涨</td></tr><tr><td>利润率</td><td>下降</td></tr></tbody></table></div></dialog>"
  },
  {
    "id": "shareAI",
    "title": "分享报告",
    "group": "可信与问答",
    "when": "报告工具栏点击分享",
    "use": "复制包含问题和研究设置的链接，分享前核对内容。",
    "html": "<dialog class=\"kr-dialog\" aria-label=\"分享报告\" open=\"\"><header><strong>分享报告</strong><button aria-label=\"关闭\"><i aria-hidden=\"true\" class=\"iconfont icon-Close\"></i></button></header><p>链接包含问题和研究设置，仅限能访问本站的人打开。</p><textarea readonly=\"\">index.html#/search?from=kexin</textarea><button class=\"btn-text\">复制链接</button></dialog>"
  },
  {
    "id": "copy",
    "title": "手动复制",
    "group": "可信与问答",
    "when": "浏览器阻止自动写入剪贴板",
    "use": "选中文字手动复制。已有弹窗时在原窗口显示。",
    "html": "<dialog class=\"kr-dialog\" aria-label=\"手动复制\" open=\"\"><header><strong>手动复制</strong><button aria-label=\"关闭\"><i aria-hidden=\"true\" class=\"iconfont icon-Close\"></i></button></header><p>浏览器未允许直接写入剪贴板，请复制下方内容。</p><textarea readonly=\"\">新能源车销量上涨、利润率下降</textarea></dialog>"
  },
  {
    "id": "excerpt",
    "title": "原文节选",
    "group": "可信与问答",
    "when": "演示对话中点击阅读节选",
    "use": "阅读出处和节选，然后关闭返回对话。",
    "html": "<dialog class=\"dsu-dialog ly-answer-dialog\" open=\"\"><div class=\"ly-answer-column\"><h3>你睡得好吗？</h3><p>第一财经 · 2026年09期 · 编者的话</p><p>7，8000 亿——这两个数字在我看完本期封面报道后，于脑海中久久不曾消失。</p></div><button class=\"dsu-button\">关闭</button></dialog>"
  },
  {
    "id": "shareMag",
    "title": "分享刊物",
    "group": "阅读与检索",
    "when": "杂志主页点击分享",
    "use": "复制本刊链接发送给读者。",
    "html": "<dialog id=\"mh-share-dialog\" open=\"\"><div class=\"mh-dialog-head\"><h2>分享这本刊</h2><button id=\"mh-close-share\" aria-label=\"关闭分享\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><p>把《第一财经》分享给同样好奇世界的人。</p><label for=\"mh-share-url\">刊物链接</label><div class=\"mh-copy-row\"><input id=\"mh-share-url\" readonly=\"\" value=\"magazine-home.html\"><button class=\"mh-button mh-primary\" id=\"mh-copy\">复制链接</button></div></dialog>"
  },
  {
    "id": "archive",
    "title": "往期杂志",
    "group": "阅读与检索",
    "when": "期刊资源详情选择往期",
    "use": "切换年份并选择期次，进入对应内容。",
    "html": "<dialog class=\"rd-modal pe-archive-modal\" aria-label=\"第一财经 · 往期杂志\" open=\"\"><div class=\"pe-archive-top\"><h2>往期杂志</h2><button class=\"pe-archive-close\" type=\"button\" data-rd-close=\"\" aria-label=\"关闭往期杂志\" title=\"关闭\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><div class=\"pe-archive-promo-wrap\"><section class=\"pe-archive-promo\" aria-label=\"全年订阅\"><div class=\"pe-archive-promo-title\"><span>A YEAR OF READING</span><h3>把阅读，留给一整年</h3></div><div class=\"pe-archive-rights\"><strong>全年订阅权益</strong><div><span>该本杂志即日起至未来1年内所有更新电子版杂志的使用权限</span><span>赠送该杂志的部分往期的杂志的使用权限，有效期1年</span></div></div><div class=\"pe-archive-subscribe\"><div class=\"pe-archive-price-block\"><div class=\"pe-archive-price\"><strong>188</strong><span>.00</span><span> DSU / 年</span></div><small>原价：<del>576.00 DSU</del></small></div><button type=\"button\" data-rd-action=\"subscribe\">订阅全年</button></div></section></div><div class=\"pe-archive-heading\"><div class=\"pe-archive-years\" aria-label=\"选择年份\"><button type=\"button\" data-pe-archive-year=\"2026\" aria-pressed=\"true\">2026</button><button type=\"button\" data-pe-archive-year=\"2025\" aria-pressed=\"false\">2025</button><button type=\"button\" data-pe-archive-year=\"2024\" aria-pressed=\"false\">2024</button><button type=\"button\" data-pe-archive-year=\"2023\" aria-pressed=\"false\">2023</button><button type=\"button\" data-pe-archive-year=\"2022\" aria-pressed=\"false\">2022</button><button type=\"button\" data-pe-archive-year=\"2021\" aria-pressed=\"false\">2021</button></div></div><div class=\"pe-archive-dialog-grid\"><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202611-z.jpg\" alt=\"第一财经 2026年11期\"><span>2026年11期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202610-z.jpg\" alt=\"第一财经 2026年10期\"><span>2026年10期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202609-z.jpg\" alt=\"第一财经 2026年09期\"><span>2026年09期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202608-z.jpg\" alt=\"第一财经 2026年08期\"><span>2026年08期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202607-z.jpg\" alt=\"第一财经 2026年07期\"><span>2026年07期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202606-z.jpg\" alt=\"第一财经 2026年06期\"><span>2026年06期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202605-z.jpg\" alt=\"第一财经 2026年05期\"><span>2026年05期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202604-z.jpg\" alt=\"第一财经 2026年04期\"><span>2026年04期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202603-z.jpg\" alt=\"第一财经 2026年03期\"><span>2026年03期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202602-z.jpg\" alt=\"第一财经 2026年02期\"><span>2026年02期</span></a><a data-pe-archive-issue=\"2026\"><img loading=\"lazy\" src=\"assets/magazine-home/dycy202601-z.jpg\" alt=\"第一财经 2026年01期\"><span>2026年01期</span></a></div></dialog>"
  },
  {
    "id": "issueToc",
    "title": "本期目录",
    "group": "阅读与检索",
    "when": "手机连续阅读页点击本期目录",
    "use": "选择文章后定位到正文，关闭返回原位置。",
    "html": "<dialog class=\"reader-directory-dialog issue-directory-dialog\" id=\"issue-directory-modal\" aria-label=\"本期目录\" open=\"\"><header class=\"reader-directory-heading\"><h2>本期目录</h2><button type=\"button\" aria-label=\"关闭目录\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></header><div class=\"reader-directory-body\"><aside class=\"portal-toc\" style=\"--issue-rail-offset: 0px;\"><a class=\"reader-resource\" aria-label=\"返回刊物首页\" data-network-adapted=\"true\"><span><strong>第一财经</strong><small>2026年09期</small></span></a><nav aria-label=\"期刊文章目录\"><div class=\"portal-toc-group\"><span>01</span><span>编者的话</span></div><a class=\"reader-toc-article\" title=\"你睡得好吗？\" aria-current=\"page\" data-network-adapted=\"true\"><span>01</span><span><strong>你睡得好吗？</strong></span></a><div class=\"portal-toc-group\"><span>02</span><span>有意思</span></div><a class=\"reader-toc-article\" title=\"大事件\" data-network-adapted=\"true\"><span>02</span><span><strong>大事件</strong></span></a><a class=\"reader-toc-article\" title=\"趋势\" data-network-adapted=\"true\"><span>03</span><span><strong>趋势</strong></span></a><a class=\"reader-toc-article\" title=\"数字世界\" data-network-adapted=\"true\"><span>04</span><span><strong>数字世界</strong></span></a><a class=\"reader-toc-article\" title=\"人物\" data-network-adapted=\"true\"><span>05</span><span><strong>人物</strong></span></a><a class=\"reader-toc-article\" title=\"声音\" data-network-adapted=\"true\"><span>06</span><span><strong>声音</strong></span></a><a class=\"reader-toc-article\" title=\"开卷\" data-network-adapted=\"true\"><span>07</span><span><strong>开卷</strong></span></a><a class=\"reader-toc-article\" title=\"反常识\" data-network-adapted=\"true\"><span>08</span><span><strong>反常识</strong></span></a><a class=\"reader-toc-article\" title=\"游戏\" data-network-adapted=\"true\"><span>09</span><span><strong>游戏</strong></span></a><a class=\"reader-toc-article\" title=\"长鑫神话\" data-network-adapted=\"true\"><span>10</span><span><strong>长鑫神话</strong></span></a><div class=\"portal-toc-group\"><span>03</span><span>有研究</span></div><a class=\"reader-toc-article\" title=\"制造“漫游”式暑假\" data-network-adapted=\"true\"><span>11</span><span><strong>制造“漫游”式暑假</strong></span></a><a class=\"reader-toc-article\" title=\"市场退潮，新导演如何“上岸”\" data-network-adapted=\"true\"><span>12</span><span><strong>市场退潮，新导演如何“上岸”</strong></span></a><a class=\"reader-toc-article\" title=\"星巴克降本的猜想\" data-network-adapted=\"true\"><span>13</span><span><strong>星巴克降本的猜想</strong></span></a><a class=\"reader-toc-article\" title=\"制造漂亮饭，制造欲望\" data-network-adapted=\"true\"><span>14</span><span><strong>制造漂亮饭，制造欲望</strong></span></a><a class=\"reader-toc-article\" title=\"关于AI数学的10个问题\" data-network-adapted=\"true\"><span>15</span><span><strong>关于AI数学的10个问题</strong></span></a><a class=\"reader-toc-article\" title=\"SHEIN的全球化账单\" data-network-adapted=\"true\"><span>16</span><span><strong>SHEIN的全球化账单</strong></span></a><a class=\"reader-toc-article\" title=\"高中生有了自己的工位\" data-network-adapted=\"true\"><span>17</span><span><strong>高中生有了自己的工位</strong></span></a><a class=\"reader-toc-article\" title=\"两个劳斯莱斯\" data-network-adapted=\"true\"><span>18</span><span><strong>两个劳斯莱斯</strong></span></a><div class=\"portal-toc-group\"><span>04</span><span>有故事</span></div><a class=\"reader-toc-article\" title=\"睡眠经济学\" data-network-adapted=\"true\"><span>19</span><span><strong>睡眠经济学</strong></span></a><div class=\"portal-toc-group\"><span>05</span><span>有态度</span></div><a class=\"reader-toc-article\" title=\"有个王国叫汤加（上）\" data-network-adapted=\"true\"><span>20</span><span><strong>有个王国叫汤加（上）</strong></span></a><a class=\"reader-toc-article\" title=\"异类难熬\" data-network-adapted=\"true\"><span>21</span><span><strong>异类难熬</strong></span></a><a class=\"reader-toc-article\" title=\"现金去哪了？\" data-network-adapted=\"true\"><span>22</span><span><strong>现金去哪了？</strong></span></a><a class=\"reader-toc-article\" title=\"《牛来》与邪典影史\" data-network-adapted=\"true\"><span>23</span><span><strong>《牛来》与邪典影史</strong></span></a><a class=\"reader-toc-article\" title=\"沉迷工作\" data-network-adapted=\"true\"><span>24</span><span><strong>沉迷工作</strong></span></a><a class=\"reader-toc-article\" title=\"AI入侵传媒业\" data-network-adapted=\"true\"><span>25</span><span><strong>AI入侵传媒业</strong></span></a><a class=\"reader-toc-article\" title=\"与不同的贝壳相遇\" data-network-adapted=\"true\"><span>26</span><span><strong>与不同的贝壳相遇</strong></span></a><div class=\"portal-toc-group\"><span>06</span><span>有腔调</span></div><a class=\"reader-toc-article\" title=\"从公斤到设计：一件旧衣的泰国之旅\" data-network-adapted=\"true\"><span>27</span><span><strong>从公斤到设计：一件旧衣的泰国之旅</strong></span></a><a class=\"reader-toc-article\" title=\"不再创造奇迹的魔术师\" data-network-adapted=\"true\"><span>28</span><span><strong>不再创造奇迹的魔术师</strong></span></a><a class=\"reader-toc-article\" title=\"冠军，是只与“同类”同行\" data-network-adapted=\"true\"><span>29</span><span><strong>冠军，是只与“同类”同行</strong></span></a><a class=\"reader-toc-article\" title=\"9月，不宜待机\" data-network-adapted=\"true\"><span>30</span><span><strong>9月，不宜待机</strong></span></a><a class=\"reader-toc-article\" title=\"我们为何痴迷“天才”？\" data-network-adapted=\"true\"><span>31</span><span><strong>我们为何痴迷“天才”？</strong></span></a><a class=\"reader-toc-article\" title=\"高寿\" data-network-adapted=\"true\"><span>32</span><span><strong>高寿</strong></span></a><a class=\"reader-toc-article\" title=\"刘同：没有每况愈下，就不要老回望过去\" data-network-adapted=\"true\"><span>33</span><span><strong>刘同：没有每况愈下，就不要老回望过去</strong></span></a></nav></aside></div></dialog>"
  },
  {
    "id": "bookToc",
    "title": "章节目录",
    "group": "阅读与检索",
    "when": "图书或独立阅读页点击目录",
    "use": "查看章节结构，选择要阅读的章节。",
    "html": "<dialog id=\"reader-directory\" class=\"reader-directory-dialog\" aria-labelledby=\"reader-directory-title\" open=\"\"><div class=\"reader-directory-heading\"><h2 id=\"reader-directory-title\">目录</h2><button type=\"button\" aria-label=\"关闭目录\"><i class=\"iconfont club-local-icon icon-Close\" aria-hidden=\"true\"></i></button></div><div class=\"reader-directory-body\"><aside class=\"portal-toc\"><a class=\"reader-resource\" aria-label=\"返回图书详情\" data-network-adapted=\"true\"><img src=\"assets/longyuan-home/ebook-8.png\" width=\"49\" height=\"66\" alt=\"《科学的历程》封面\" loading=\"lazy\"><span><strong>科学的历程</strong><small>未知作者</small></span></a><nav aria-label=\"图书章节目录\"><div class=\"portal-toc-group\"><span>01</span><span>第一章<div class=\"reader-chapter-actions\"><a class=\"reader-chapter-tool\" data-chapter-mode=\"audio\" data-chapter-index=\"0\" title=\"音频课\" aria-label=\"音频课\" data-network-adapted=\"true\"><img src=\"assets/book-capabilities/audio.png\" width=\"20\" height=\"20\" alt=\"\" loading=\"lazy\"></a><a class=\"reader-chapter-tool\" data-chapter-mode=\"anki\" data-chapter-index=\"0\" title=\"Anki 卡片\" aria-label=\"Anki 卡片\" data-network-adapted=\"true\"><img src=\"assets/book-capabilities/anki.png\" width=\"20\" height=\"20\" alt=\"\" loading=\"lazy\"></a></div></span></div><a class=\"reader-toc-article\" aria-current=\"page\" data-network-adapted=\"true\"><span>1.1</span><span><strong>希腊古典时代的科学</strong></span></a><a class=\"reader-toc-article\" data-network-adapted=\"true\"><span>1.2</span><span><strong>阅读与思考：希腊古典时代的科学</strong></span></a><div class=\"portal-toc-group\"><span>02</span><span>第二章<div class=\"reader-chapter-actions\"><a class=\"reader-chapter-tool\" data-chapter-mode=\"audio\" data-chapter-index=\"1\" title=\"音频课\" aria-label=\"音频课\" data-network-adapted=\"true\"><img src=\"assets/book-capabilities/audio.png\" width=\"20\" height=\"20\" alt=\"\" loading=\"lazy\"></a><a class=\"reader-chapter-tool\" data-chapter-mode=\"anki\" data-chapter-index=\"1\" title=\"Anki 卡片\" aria-label=\"Anki 卡片\" data-network-adapted=\"true\"><img src=\"assets/book-capabilities/anki.png\" width=\"20\" height=\"20\" alt=\"\" loading=\"lazy\"></a></div></span></div><a class=\"reader-toc-article\" data-network-adapted=\"true\"><span>2.1</span><span><strong>西学东渐与近代中国科学技术的落后</strong></span></a><a class=\"reader-toc-article\" data-network-adapted=\"true\"><span>2.2</span><span><strong>阅读与思考：西学东渐与近代中国科学技术的落后</strong></span></a><div class=\"portal-toc-group\"><span>03</span><span>第三章<div class=\"reader-chapter-actions\"><a class=\"reader-chapter-tool\" data-chapter-mode=\"audio\" data-chapter-index=\"2\" title=\"音频课\" aria-label=\"音频课\" data-network-adapted=\"true\"><img src=\"assets/book-capabilities/audio.png\" width=\"20\" height=\"20\" alt=\"\" loading=\"lazy\"></a><a class=\"reader-chapter-tool\" data-chapter-mode=\"anki\" data-chapter-index=\"2\" title=\"Anki 卡片\" aria-label=\"Anki 卡片\" data-network-adapted=\"true\"><img src=\"assets/book-capabilities/anki.png\" width=\"20\" height=\"20\" alt=\"\" loading=\"lazy\"></a></div></span></div><a class=\"reader-toc-article\" data-network-adapted=\"true\"><span>3.1</span><span><strong>中世纪后期欧洲学术的复兴</strong></span></a><a class=\"reader-toc-article\" data-network-adapted=\"true\"><span>3.2</span><span><strong>阅读与思考：中世纪后期欧洲学术的复兴</strong></span></a></nav></aside></div></dialog>"
  },
  {
    "id": "original",
    "title": "原貌阅读",
    "group": "阅读与检索",
    "when": "支持原貌且具备权限时切换原貌",
    "use": "查看双页、翻页、切换背景，退出后回到文本阅读。",
    "html": "<dialog class=\"native-original-spread\" aria-label=\"第一财经原貌阅读\" open=\"\">\n   <div class=\"original-rail original-rail-left\" aria-label=\"向前翻页\">\n    <button data-original-step=\"-1\" aria-label=\"上一原貌页\"><img src=\"assets/original-reader-ui/5623e.svg\" alt=\"\" loading=\"lazy\"></button>\n    <button data-original-edge=\"first\" aria-label=\"跳到首页\"><img src=\"assets/original-reader-ui/98641.svg\" alt=\"\" loading=\"lazy\"></button>\n   </div>\n   <div class=\"native-original-pages original-spread-pages\"><figure data-native-page=\"1\"><div class=\"native-original-tiles\" role=\"img\" aria-label=\"原貌第1页\" style=\"aspect-ratio:1448/2048;grid-template-columns:1448fr;grid-template-rows:2048fr\"><img alt=\"\" aria-hidden=\"true\" width=\"1448\" height=\"2048\" style=\"grid-column:1;grid-row:1\" loading=\"lazy\" src=\"assets/magazine-home/dycy202609-z.jpg\"></div><figcaption>01 / 140</figcaption></figure><button class=\"original-open-cover\" type=\"button\" aria-label=\"打开杂志封面\"></button></div>\n   <div class=\"original-rail original-rail-right\" aria-label=\"原貌阅读工具\">\n    <button data-original-directory=\"\" aria-label=\"原貌目录\" aria-expanded=\"false\"><img src=\"assets/original-reader-ui/8d639.svg\" alt=\"\" loading=\"lazy\"></button>\n    <div class=\"original-rail-group\">\n     <button data-original-step=\"1\" aria-label=\"下一原貌页\"><img src=\"assets/original-reader-ui/5623e.svg\" alt=\"\" loading=\"lazy\"></button>\n     <button data-original-edge=\"last\" aria-label=\"跳到末页\"><img src=\"assets/original-reader-ui/0fb05.svg\" alt=\"\" loading=\"lazy\"></button>\n    </div>\n    <button class=\"original-mode-active\" data-original-close=\"\" aria-label=\"切换为文本阅读\"><i class=\"iconfont club-local-icon icon-double\" aria-hidden=\"true\"></i></button>\n    <div class=\"original-color-settings\">\n     <div class=\"original-color-options\" role=\"group\" aria-label=\"阅读背景色\" aria-hidden=\"true\" inert=\"\">\n      <button type=\"button\" data-original-color=\"white\" aria-label=\"白色\" title=\"白色\" aria-pressed=\"true\"></button><button type=\"button\" data-original-color=\"green\" aria-label=\"浅绿色\" title=\"浅绿色\" aria-pressed=\"false\"></button><button type=\"button\" data-original-color=\"yellow\" aria-label=\"浅黄色\" title=\"浅黄色\" aria-pressed=\"false\"></button><button type=\"button\" data-original-color=\"blue\" aria-label=\"浅蓝色\" title=\"浅蓝色\" aria-pressed=\"false\"></button>\n     </div>\n     <button data-original-more=\"\" aria-label=\"更多阅读选项\" aria-expanded=\"false\"><img src=\"assets/original-reader-ui/cc41b.svg\" alt=\"\" loading=\"lazy\"><img src=\"assets/original-reader-ui/98ae5.svg\" alt=\"\" loading=\"lazy\"></button>\n    </div>\n   </div>\n   <output class=\"original-spread-number\" aria-live=\"polite\"></output>\n   </dialog>"
  },
  {
    "id": "notes",
    "title": "我的笔记",
    "group": "阅读与检索",
    "when": "图书阅读工作区打开笔记",
    "use": "新增、筛选、编辑或删除个人笔记。",
    "html": "<dialog class=\"book-notes-drawer\" aria-labelledby=\"book-notes-title\" open=\"\"><header><div><span class=\"club-overline\">MY NOTES</span><h2 id=\"book-notes-title\">我的笔记</h2></div><button type=\"button\" data-notes-close=\"\" aria-label=\"关闭笔记\"><i class=\"iconfont icon-Close1\" aria-hidden=\"true\"></i></button></header><div class=\"book-notes-context\"><strong></strong><span></span></div><form class=\"book-notes-form\"><label for=\"private-book-note\">记下你的想法</label><textarea id=\"private-book-note\" name=\"note\" rows=\"5\" maxlength=\"2000\" placeholder=\"摘录一句话，或记录此刻的理解……\" required=\"\"></textarea><div><span>仅自己可见</span><button class=\"button dark\" type=\"submit\">保存笔记</button></div><p data-notes-status=\"\" role=\"status\"></p></form><div class=\"book-notes-filter\"><label for=\"private-note-scope\">查看范围</label><select id=\"private-note-scope\"><option value=\"book\">整本书</option><option value=\"chapter\">当前章节</option></select><span data-notes-total=\"\">0 条</span></div><div class=\"book-notes-list\"><div class=\"book-notes-empty\"><h3>把这一刻的理解留下来</h3><p>写下第一条笔记，再读时就能找到它。</p></div></div></dialog>"
  },
  {
    "id": "bookShare",
    "title": "分享图书",
    "group": "阅读与检索",
    "when": "图书详情点击分享",
    "use": "复制图书地址。此处使用示例书名。",
    "html": "<dialog id=\"portal-dialog\" aria-labelledby=\"portal-dialog-title\" open=\"\"><form method=\"dialog\"><button class=\"club-dialog-close\" aria-label=\"关闭弹窗\"><i class=\"iconfont icon-Close1\" aria-hidden=\"true\"></i></button></form><div id=\"portal-dialog-content\"><span class=\"club-overline\">LONGYUAN READING CLUB</span><h2 id=\"portal-dialog-title\">分享《古希腊科学》</h2><label>图书地址<input readonly=\"\" value=\"portal.html#/book/8\"></label></div></dialog>"
  },
  {
    "id": "filter",
    "title": "移动端筛选",
    "group": "阅读与检索",
    "when": "窄屏搜索结果点击筛选",
    "use": "选择杂志、年份、期号与栏目，可清空后重新选择。",
    "html": "<dialog class=\"cs-filter-sheet\" id=\"cs-filter-sheet\" aria-labelledby=\"cs-filter-title\" open=\"\"><header><h2 id=\"cs-filter-title\">筛选</h2><button type=\"button\" data-sheet-close=\"\" aria-label=\"关闭筛选\"><i class=\"iconfont icon-Close1\" aria-hidden=\"true\"></i></button></header><div class=\"cs-sheet-fields\"><div class=\"cs-sheet-field\"><span>杂志</span><div class=\"cs-facet\"><button type=\"button\" class=\"cs-facet-button\" data-cs-facet=\"journal\" aria-label=\"杂志\" aria-haspopup=\"listbox\" aria-expanded=\"false\" aria-controls=\"cs-select-menu\"><span>杂志</span><i class=\"iconfont icon-Arrow_Down\" aria-hidden=\"true\"></i></button></div></div><div class=\"cs-sheet-field\"><span>年份</span><div class=\"cs-facet\"><button type=\"button\" class=\"cs-facet-button\" data-cs-facet=\"year\" aria-label=\"年份\" aria-haspopup=\"listbox\" aria-expanded=\"false\" aria-controls=\"cs-select-menu\"><span>年份</span><i class=\"iconfont icon-Arrow_Down\" aria-hidden=\"true\"></i></button></div></div><div class=\"cs-sheet-field\"><span>期号</span><div class=\"cs-facet\"><button type=\"button\" class=\"cs-facet-button\" data-cs-facet=\"issue\" aria-label=\"期号\" aria-haspopup=\"listbox\" aria-expanded=\"false\" aria-controls=\"cs-select-menu\"><span>期号</span><i class=\"iconfont icon-Arrow_Down\" aria-hidden=\"true\"></i></button></div></div><div class=\"cs-sheet-field\"><span>栏目</span><div class=\"cs-facet\"><button type=\"button\" class=\"cs-facet-button\" data-cs-facet=\"section\" aria-label=\"栏目\" aria-haspopup=\"listbox\" aria-expanded=\"false\" aria-controls=\"cs-select-menu\"><span>栏目</span><i class=\"iconfont icon-Arrow_Down\" aria-hidden=\"true\"></i></button></div></div></div><footer><button type=\"button\" data-sheet-done=\"\">查看 0 条结果</button></footer><div id=\"cs-select-menu\" class=\"cs-select-menu\" popover=\"auto\" role=\"listbox\"></div></dialog>"
  },
  {
    "id": "guide",
    "title": "移动阅读向导",
    "group": "阅读与检索",
    "when": "手机上展开已收起的阅读向导",
    "use": "查看推荐或提交问题，关闭后回到原页面。",
    "html": "<dialog class=\"qikan-guide-dialog\" aria-label=\"阅读向导\" open=\"\"><aside class=\"pe-chat\" aria-label=\"阅读对话\" style=\"display: flex; will-change: transform, opacity; opacity: 0.644218; transform: translateX(17.0775px) scale(0.991105);\"><div class=\"pe-guide-heading\"><img class=\"pe-guide-avatar\" src=\"assets/reading-guide-avatar-v3.png\" width=\"44\" height=\"44\" alt=\"\" loading=\"lazy\"><div><h2>阅读向导</h2><p>找好文章，也帮你读得更舒服</p></div><button type=\"button\" class=\"pe-chat-toggle pe-icon-button\" data-pe-chat-toggle=\"\" aria-label=\"关闭阅读向导\" title=\"收起对话\" aria-expanded=\"true\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i><span class=\"pe-tooltip\">收起对话</span></button></div><div class=\"pe-chat-messages\" aria-live=\"polite\"><div class=\"pe-guide-welcome guide-unified-welcome\"><h3>此刻，想读点什么？</h3><p>说说你的想法，或从这里开始。</p><button class=\"pe-guide-prompt\" data-pe-prompt=\"帮我挑一篇\"><span><strong>帮我挑一篇</strong><small>说说此刻的心情或兴趣，我按你的状态选</small></span><i class=\"iconfont icon-Arrow_Forward-2\" aria-hidden=\"true\"></i></button><button class=\"pe-guide-prompt\" data-pe-prompt=\"给自己十分钟\"><span><strong>给自己十分钟</strong><small>选一篇轻松、可读全文的短文</small></span><i class=\"iconfont icon-Arrow_Forward-2\" aria-hidden=\"true\"></i></button><button class=\"pe-guide-prompt\" data-pe-prompt=\"问一个主题\"><span><strong>问一个主题</strong><small>先告诉我想聊什么，答案带原文出处</small></span><i class=\"iconfont icon-Arrow_Forward-2\" aria-hidden=\"true\"></i></button></div></div><div class=\"pe-chat-form-wrap\"><form class=\"pe-chat-form guide-unified-composer\"><textarea rows=\"2\" aria-label=\"向本刊提问\" placeholder=\"关于这篇文章，你想了解什么？\n例如：这期有哪些关于消费的文章？\" required=\"\"></textarea><div class=\"pe-chat-tools\"><label class=\"pe-chat-attach\" tabindex=\"0\" role=\"button\" title=\"添加内容\" aria-label=\"添加内容\"><i class=\"iconfont icon-Link\" aria-hidden=\"true\"></i></label><button type=\"submit\" aria-label=\"发送提问\" title=\"发送提问\"><i class=\"iconfont icon-Arrow_Forward-2\" aria-hidden=\"true\"></i></button></div></form></div></aside></dialog>"
  },
  {
    "id": "paper",
    "title": "文献研读",
    "group": "阅读与检索",
    "when": "学术列表中打开支持研读的文献",
    "use": "查看摘要、关键词及收藏操作。",
    "html": "<dialog id=\"academic-reader-dialog\" aria-labelledby=\"academic-reader-title\" open=\"\"><div class=\"academic-dialog-top\"><span>文献研读</span><button id=\"academic-reader-close\" aria-label=\"关闭文献阅读\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><div id=\"academic-reader-body\">\n      <div class=\"academic-paper-eyebrow\"><span>综述</span><span>2026</span><span>教育科技</span></div>\n      <h2 id=\"academic-reader-title\">人工智能赋能个性化阅读的路径研究</h2>\n      <p>林知远、周宁 · 教育技术观察</p>\n      <h3>摘要</h3>\n      <p>梳理 AI 推荐、对话式导读和阅读反馈在个性化阅读中的应用，讨论技术效率与深度理解之间的平衡。</p>\n      <h3>研读片段</h3>\n      <p>研究认为，AI 更适合承担线索整理、词汇解释和进度反馈；价值判断、文本细读与观点比较仍需要读者主动完成。</p>\n      <h3>关键词</h3>\n      <div class=\"academic-paper-keywords\"><button type=\"button\" data-ac-keyword=\"人工智能\">人工智能</button><button type=\"button\" data-ac-keyword=\"个性化阅读\">个性化阅读</button><button type=\"button\" data-ac-keyword=\"教育技术\">教育技术</button></div>\n      <div class=\"academic-dialog-actions\">\n        <button class=\"btn\" type=\"button\" data-ac-save=\"1\">加入阅读清单</button>\n        <a class=\"btn btn-outline\">问 AI 梳理</a>\n        <button class=\"btn btn-outline\" type=\"button\" data-ac-close-dialog=\"\">稍后再读</button>\n      </div></div></dialog>"
  },
  {
    "id": "event",
    "title": "报名信息",
    "group": "阅读与检索",
    "when": "登录后再次点击已报名的未结束活动",
    "use": "核对参与人、时间、地点及报名状态。",
    "html": "<dialog id=\"portal-dialog\" aria-labelledby=\"portal-dialog-title\" open=\"\"><form method=\"dialog\"><button class=\"club-dialog-close\" aria-label=\"关闭弹窗\"><i class=\"iconfont icon-Close1\" aria-hidden=\"true\"></i></button></form><div id=\"portal-dialog-content\"><span class=\"club-overline\">LONGYUAN READING CLUB</span><h2 id=\"portal-dialog-title\">报名信息</h2><p>读者共读会</p><p>参与人：演示读者</p><p>2026 年 10 月 · 线上</p><p>状态：已报名</p></div></dialog>"
  },
  {
    "id": "trial",
    "title": "单刊会员体验",
    "group": "单刊与旧版",
    "when": "单刊会员页选择体验方案",
    "use": "核对期限后确认体验。此处为示例方案。",
    "html": "<dialog class=\"signed-member-dialog\" aria-label=\"会员方案\" open=\"\"><form method=\"dialog\"><button class=\"signed-dialog-close\" aria-label=\"关闭弹窗\"><i class=\"iconfont icon-Close\"></i></button></form><h2>确认体验月度会员</h2><p>你选择了月度方案 · 30 DSU / 30 天。</p><p>确认后即可开启所选会员权益。</p><button class=\"button dark\">确认体验开通</button></dialog>"
  },
  {
    "id": "myPlan",
    "title": "已有体验会员",
    "group": "单刊与旧版",
    "when": "已有单刊会员时再次领取体验",
    "use": "查看会员类型和有效期。",
    "html": "<dialog class=\"signed-member-dialog\" aria-label=\"会员方案\" open=\"\"><form method=\"dialog\"><button class=\"signed-dialog-close\" aria-label=\"关闭弹窗\"><i class=\"iconfont icon-Close\"></i></button></form><h2>我的会员</h2><p>7 天体验会员 · 有效期至 2027-01-06</p></dialog>"
  },
  {
    "id": "redeem",
    "title": "兑换码未匹配",
    "group": "单刊与旧版",
    "when": "单刊会员提交无效兑换码",
    "use": "关闭提示并检查兑换码。",
    "html": "<dialog class=\"signed-member-dialog\" aria-label=\"会员方案\" open=\"\"><form method=\"dialog\"><button class=\"signed-dialog-close\" aria-label=\"关闭弹窗\"><i class=\"iconfont icon-Close\"></i></button></form><h2>兑换码未匹配</h2><p>请检查兑换码后重试。</p></dialog>"
  },
  {
    "id": "refshare",
    "title": "分享这一期",
    "group": "单刊与旧版",
    "when": "旧版期刊详情点击分享",
    "use": "选择分享平台或复制原刊地址。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>分享这一期</h2><div class=\"rd-actions\"><a class=\"rd-button\" target=\"_blank\" rel=\"noopener noreferrer\">微博</a><a class=\"rd-button\" target=\"_blank\" rel=\"noopener noreferrer\">QQ 空间</a><button class=\"rd-button\" data-rd-action=\"wechat\">微信</button></div><label>原刊地址<input class=\"rd-share-url\" readonly=\"\" value=\"https://www.qikan.com.cn/magdetails/BE43497A-FCCC-49C3-8E79-5A58E8632CB4/2026/9.html\"></label><p>复制原刊地址，即可分享给朋友。</p></dialog>"
  },
  {
    "id": "refwechat",
    "title": "分享到微信",
    "group": "单刊与旧版",
    "when": "旧版分享窗口选择微信",
    "use": "复制链接后粘贴到微信。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>分享到微信</h2><p>复制下方原刊地址，粘贴到微信发送给朋友。</p><input class=\"rd-share-url\" readonly=\"\" value=\"https://www.qikan.com.cn/magdetails/BE43497A-FCCC-49C3-8E79-5A58E8632CB4/2026/9.html\"></dialog>"
  },
  {
    "id": "refsubscribe",
    "title": "订阅全年说明",
    "group": "单刊与旧版",
    "when": "旧版资源页选择全年订阅",
    "use": "查看范围与期限。价格为旧版示例。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>订阅全年</h2><p>第一财经 · 全年电子版</p><h2>188.00 DSU</h2><p>未来一年更新的电子版杂志，以及赠送的部分往期阅读权限，有效期一年。</p><p class=\"rd-note\"></p><div class=\"rd-actions\"><a class=\"rd-button rd-primary\" target=\"_blank\" rel=\"noopener noreferrer\">前往龙源期刊网</a><button class=\"rd-button \" data-rd-action=\"login\">登录与支付说明</button></div></dialog>"
  },
  {
    "id": "refpurchase",
    "title": "单期购买说明",
    "group": "单刊与旧版",
    "when": "旧版资源页选择购买",
    "use": "查看原站促销和购买说明，非当前订单价。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>购买这一期</h2><p>第一财经 · 2026 年第 09 期</p><h2>18.00 DSU</h2><p>单期促销价 · 原定价 48.00 DSU</p><p class=\"rd-note\"></p><div class=\"rd-actions\"><a class=\"rd-button rd-primary\" target=\"_blank\" rel=\"noopener noreferrer\">前往龙源期刊网</a><button class=\"rd-button \" data-rd-action=\"login\">登录与支付说明</button></div></dialog>"
  },
  {
    "id": "refrecharge",
    "title": "余额不足说明",
    "group": "单刊与旧版",
    "when": "旧版流程查看充值说明",
    "use": "通过原站补足余额。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>余额不足与充值</h2><p>余额不足时，可在原站为账户充值后继续购买。</p><a class=\"rd-button rd-primary\" target=\"_blank\" rel=\"noopener noreferrer\">前往龙源期刊网</a><div class=\"rd-actions\"><button class=\"rd-button \" data-rd-action=\"recharge\">余额不足 / 充值说明</button><button class=\"rd-button \" data-rd-action=\"payment\">微信支付说明</button></div></dialog>"
  },
  {
    "id": "reflogin",
    "title": "登录后继续",
    "group": "单刊与旧版",
    "when": "旧版流程查看登录说明",
    "use": "前往原站登录，当前主流程已改为原地登录。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>登录后继续</h2><p>请在龙源期刊网登录或注册，再确认购买。</p><a class=\"rd-button rd-primary\" target=\"_blank\" rel=\"noopener noreferrer\">前往龙源期刊网</a><div class=\"rd-actions\"><button class=\"rd-button \" data-rd-action=\"recharge\">余额不足 / 充值说明</button><button class=\"rd-button \" data-rd-action=\"payment\">微信支付说明</button></div></dialog>"
  },
  {
    "id": "refpayment",
    "title": "微信支付说明",
    "group": "单刊与旧版",
    "when": "旧版资源页查看支付说明",
    "use": "核对原站商品和金额，不在此扣费。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>微信支付</h2><p>请确认所选商品及支付金额。</p><a class=\"rd-button rd-primary\" target=\"_blank\" rel=\"noopener noreferrer\">前往龙源期刊网</a><div class=\"rd-actions\"><button class=\"rd-button \" data-rd-action=\"recharge\">余额不足 / 充值说明</button><button class=\"rd-button \" data-rd-action=\"payment\">微信支付说明</button></div></dialog>"
  },
  {
    "id": "refcontent",
    "title": "读书会内容预览",
    "group": "单刊与旧版",
    "when": "读书会选择媒体、活动或领读人",
    "use": "查看内容介绍和开放状态。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>作者对谈</h2><span class=\"rd-state\">视频</span><p>属于《第一财经》读书会。正式内容将关联本刊期次、领读人和单刊会员权限。</p><p>媒体介绍、关联原文与播放内容将在资源接入后展示。</p></dialog>"
  },
  {
    "id": "reffacsimile",
    "title": "原貌版未开放",
    "group": "单刊与旧版",
    "when": "仅有封面的旧版刊物点击原貌",
    "use": "查看封面和授权状态。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>原貌版</h2><img class=\"rd-preview-cover\" src=\"assets/magazine-home/dycy202609-z.jpg\" alt=\"第一财经 2026年09期\" loading=\"lazy\"><p>2026年09期 · 当前仅有封面资源，内页原貌版待授权接入。</p></dialog>"
  },
  {
    "id": "refmember",
    "title": "单刊会员说明",
    "group": "单刊与旧版",
    "when": "旧版刊物查看单刊会员",
    "use": "了解权益覆盖范围，与全站会员分开。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"资源预览\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>单刊会员</h2><span class=\"rd-eyebrow\">读者 · 2026年09期</span><p>会员方案将列明文章、音视频、活动及往期的覆盖范围。</p><dl class=\"rd-facts\"><div><dt>价格</dt><dd>待配置</dd></div><div><dt>阅读范围</dt><dd>待确认</dd></div><div><dt>有效期限</dt><dd>以正式商品为准</dd></div></dl><p class=\"rd-note\">当前为方案展示，尚未开放下单。</p></dialog>"
  },
  {
    "id": "tool",
    "title": "图书工具预览",
    "group": "单刊与旧版",
    "when": "旧版图书页点击自测等工具",
    "use": "查看功能说明，前往原站使用。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"第一财经 · 往期杂志\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>自测</h2><p class=\"rd-meta\">《古希腊科学》</p><p>检验理解，回看薄弱处</p><a class=\"rd-button rd-primary\" target=\"_blank\" rel=\"noopener noreferrer\">前往原站查看</a></dialog>"
  },
  {
    "id": "rd",
    "title": "资源分享",
    "group": "单刊与旧版",
    "when": "通用资源页点击分享",
    "use": "复制当前资源的访问地址。",
    "html": "<dialog class=\"rd-modal\" aria-label=\"第一财经 · 往期杂志\" open=\"\"><div class=\"rd-modal-top\"><span>龙源阅读 · 内容预览</span><button class=\"rd-button\" data-rd-close=\"\" aria-label=\"关闭预览\"><i class=\"iconfont icon-Close\" aria-hidden=\"true\"></i></button></div><h2>分享这份阅读资源</h2><label>页面地址<input class=\"rd-share-url\" readonly=\"\" value=\"index.html#/magazines\"></label></dialog>"
  }
];
