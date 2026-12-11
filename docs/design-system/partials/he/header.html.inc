{{header_open}}
    <div class="nb-wrap nb-site-header__bar">
        <a href="{{root}}he/" class="nb-site-header__brand"{{current_home}}><img src="{{root}}assets/img/brand/nubart-horizontal-white.svg" width="408" height="72" alt="Nubart – דף הבית"></a>
        <button type="button" class="nb-menu-toggle" aria-controls="nb-site-nav" aria-expanded="false" aria-label="תפריט ראשי" hidden>
            <svg class="nb-icon" data-menu-icon aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#list"/></svg><svg class="nb-icon" data-close-icon hidden aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#x-lg"/></svg>
        </button>
        <nav id="nb-site-nav" class="nb-site-nav" aria-label="ניווט ראשי">
            <ul class="nb-site-nav__links" role="list">
                <li>
                    <details name="nb-site-navigation">
                        <summary>מוצרים <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}he/audio-guides/"{{current_guide}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headphones"/></svg><span><strong>Nubart GUIDE</strong><small>סיורי אודיו עצמאיים מבוססי QR (PWA)</small></span></a></li>
                            <li><a href="{{root}}he/ai-simultaneous-interpretation/"{{current_translate}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#translate"/></svg><span><strong>Nubart TRANSLATE</strong><small>תרגום סימולטני באמצעות בינה מלאכותית בזמן אמת לאירועים שלכם</small></span></a></li>
                            <li><a href="{{root}}sync/"{{current_sync}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-video3"/></svg><span><strong>Nubart SYNC</strong><small>קוד QR להזרמת אודיו רב-לשוני של הסרטונים שלכם באתר בסנכרון מושלם.</small></span></a></li>
                        </ul>
                    </details>
                </li>
                <li><a href="{{root}}he/blog/"{{current_blog}}>בלוג</a></li>
                <li><a href="{{root}}he/contact.html"{{current_contact}}>{{contact_label}}</a></li>
                <li><a rel="nofollow noopener" target="_blank" href="https://www.nub.art/customer/login"><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-circle"/></svg>כניסה</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#globe"/></svg><span class="nb-visually-hidden">שפות</span><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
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
                            <li><a href="{{root}}ja/">日本語</a></li>
                            <li><a href="{{root}}he/">עִברִית</a></li>
                        </ul>
                    </details>
                </li>
{{mobile_items}}
            </ul>
        </nav>
    </div>
{{header_close}}
