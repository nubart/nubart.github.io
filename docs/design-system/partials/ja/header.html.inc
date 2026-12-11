{{header_open}}
    <div class="nb-wrap nb-site-header__bar">
        <a href="{{root}}ja/" class="nb-site-header__brand"{{current_home}}><img src="{{root}}assets/img/brand/nubart-horizontal-white.svg" width="408" height="72" alt="Nubart ホーム"></a>
        <button type="button" class="nb-menu-toggle" aria-controls="nb-site-nav" aria-expanded="false" aria-label="メインメニュー" hidden>
            <svg class="nb-icon" data-menu-icon aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#list"/></svg><svg class="nb-icon" data-close-icon hidden aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#x-lg"/></svg>
        </button>
        <nav id="nb-site-nav" class="nb-site-nav" aria-label="メインナビゲーション">
            <ul class="nb-site-nav__links" role="list">
                <li>
                    <details name="nb-site-navigation">
                        <summary>製品一覧 <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}ja/audio-guides/"{{current_guide}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headphones"/></svg><span><strong>Nubart GUIDE</strong><small>QRコード対応のセルフ音声ガイドツアー（PWA）</small></span></a></li>
                            <li><a href="{{root}}ja/ai-simultaneous-translation/"{{current_translate}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#translate"/></svg><span><strong>Nubart TRANSLATE</strong><small>会議・イベント向けリアルタイムAI同時通訳</small></span></a></li>
                        </ul>
                    </details>
                </li>
                <li><a href="{{root}}ja/blog/"{{current_blog}}>ブログ</a></li>
                <li><a href="{{root}}ja/audio-guides/faq.html">よくある質問</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary>連絡先 <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}ja/team.html"{{current_about}}>チーム紹介</a></li>
                            <li><a href="{{root}}ja/contact.html"{{current_contact}}>{{contact_label}}</a></li>
                            <li><a href="{{root}}ja/quote-samples.html">見積もりやサンプルの依頼</a></li>
                        </ul>
                    </details>
                </li>
                <li><a rel="nofollow noopener" target="_blank" href="https://www.nub.art/customer/login"><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-circle"/></svg>ログイン</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#globe"/></svg><span class="nb-visually-hidden">言語</span><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}">English</a></li>
                            <li><a href="{{root}}es/">Español</a></li>
                            <li><a href="{{root}}de/">Deutsch</a></li>
                            <li><a href="{{root}}fr/">Français</a></li>
                            <li><a href="{{root}}pt-br/">Português</a></li>
                            <li><a href="{{root}}nl/">Nederlands</a></li>
                            <li><a href="{{root}}it/">Italiano</a></li>
                            <li><a href="{{root}}pl/">Polski</a></li>
                            <li><a href="{{root}}bg/">български</a></li>
                            <li><a href="{{root}}he/">עִברִית</a></li>
                        </ul>
                    </details>
                </li>
{{mobile_items}}
            </ul>
        </nav>
    </div>
{{header_close}}
