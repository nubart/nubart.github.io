{{header_open}}
    <div class="nb-wrap nb-site-header__bar">
        <a href="{{root}}" class="nb-site-header__brand"{{current_home}}><img src="{{root}}assets/img/brand/nubart-horizontal-white.svg" width="408" height="72" alt="Nubart home"></a>
        <button type="button" class="nb-menu-toggle" aria-controls="nb-site-nav" aria-expanded="false" aria-label="Main menu" hidden>
            <svg class="nb-icon" data-menu-icon aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#list"/></svg><svg class="nb-icon" data-close-icon hidden aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#x-lg"/></svg>
        </button>
        <nav id="nb-site-nav" class="nb-site-nav" aria-label="Main navigation">
            <ul class="nb-site-nav__links" role="list">
                <li>
                    <details name="nb-site-navigation">
                        <summary>Products <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}audio-guides/"{{current_guide}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headphones"/></svg><span><strong>Nubart GUIDE</strong><small>Self-guided QR-based audio tours (PWA)</small></span></a></li>
                            <li><a href="{{root}}digital-tour-guide-app/"{{current_live}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headset"/></svg><span><strong>Nubart LIVE</strong><small>Tour guide system with live AI translation</small></span></a></li>
                            <li><a href="{{root}}audio-commentary-system/"{{current_motion}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#bus-front-fill"/></svg><span><strong>Nubart MOTION</strong><small>Triggered commentary system for boats, buses &amp; other vehicles</small></span></a></li>
                            <li><a href="{{root}}ai-simultaneous-interpretation/"{{current_translate}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#translate"/></svg><span><strong>Nubart TRANSLATE</strong><small>Simultaneous AI-translation in real-time for your events</small></span></a></li>
                            <li><a href="{{root}}audio-guides/ar-game-quiz.html"{{current_game}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#controller"/></svg><span><strong>Nubart GAME</strong><small>Interactive AR game and quiz to integrate in your audio guide.</small></span></a></li>
                            <li><a href="{{root}}sync/"{{current_sync}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-video3"/></svg><span><strong>Nubart SYNC</strong><small>A QR-code to stream the multilingual audio of your on-site videos in perfect sync.</small></span></a></li>
                        </ul>
                    </details>
                </li>
                <li><a href="{{root}}x-blog/"{{current_blog}}>Blog</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary>Contact <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}about.html"{{current_about}}>About us</a></li>
                            <li><a href="{{root}}contact.html"{{current_contact}}>{{contact_label}}</a></li>
                        </ul>
                    </details>
                </li>
                <li><a rel="nofollow noopener" target="_blank" href="https://www.nub.art/customer/login"><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-circle"/></svg>Login</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#globe"/></svg><span class="nb-visually-hidden">Languages</span><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}es/">Español</a></li>
                            <li><a href="{{root}}de/">Deutsch</a></li>
                            <li><a href="{{root}}fr/">Français</a></li>
                            <li><a href="{{root}}pt-br/">Português</a></li>
                            <li><a href="{{root}}nl/">Nederlands</a></li>
                            <li><a href="{{root}}it/">Italiano</a></li>
                            <li><a href="{{root}}pl/">Polski</a></li>
                            <li><a href="{{root}}bg/">български</a></li>
                            <li><a href="{{root}}he/">עִברִית</a></li>
                            <li><a href="{{root}}ja/">日本語</a></li>
                        </ul>
                    </details>
                </li>
{{mobile_items}}
            </ul>
        </nav>
    </div>
{{header_close}}
