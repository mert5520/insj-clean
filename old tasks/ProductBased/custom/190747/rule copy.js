/* OPT-189919 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 454 : 455;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        learnButton: 'Learn More',
        sidebar: {
            title: 'Features',
            closeButtonLabel: 'Close'
        },
        features: [
            {
                title: 'PopCush™',
                description: 'Designed for skateboarding with enhanced cushioning for trusted impact protection that does not sacrifice board feel'
            },
            {
                title: 'Duracap™',
                description: 'Thin, protective rubber underlay designed for skateboarding for extra durability and protection in high-wear areas'
            },
            {
                title: 'Easy On, Easy Off',
                description: 'Easy On, Easy Off Kids Shoes are designed to make it easy for kids to slip these shoes on and off themselves'
            },
            {
                title: 'MTE',
                description: 'MTE products are activity-inspired and purpose-built to protect you from the elements. Rain, sleet, snow, mud, wind - nothing is going to stand between you and your next adventure'
            },
            {
                title: 'Wafflecup BMX',
                description: 'Designed to deliver the best combination of pedalfeel, support and durability'
            },
            {
                title: 'ComfyCush™',
                description: 'ComfyCush is a new softer, cushiony outsole that gives a first-class fit that feels like walking on a cloud'
            },
            {
                title: 'Sickstick',
                description: ''
            },
            {
                title: 'Ultracush',
                description: ''
            },
            {
                title: 'VR3-cush',
                description: ''
            },
            {
                title: 'VR3-waffle',
                description: ''
            },
            {
                title: 'VR3',
                description: ''
            },
            {
                title: 'Van Doren Gum Rubber Compound',
                description: ''
            },
            {
                title: 'Lux Liner',
                description: ''
            },
            {
                title: 'RapidWeld',
                description: ''
            },
            {
                title: 'Ultimate Waffle',
                description: ''
            },
            {
                title: 'Wafflecup',
                description: ''
            }
        ]
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-custom-hide-${ variationId }`,
        learnButton: `ins-custom-learn-button-${ variationId }`,
        clone: `ins-custom-clone-${ variationId }`,
        sidebar: `ins-custom-sidebar-${ variationId }`,
        sidebarActive: `ins-custom-sidebar-active-${ variationId }`,
        featuresList: `ins-custom-features-list-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        featureItem: `ins-custom-feature-item-${ variationId }`,
        featureText: `ins-custom-feature-text-${ variationId }`,
        featureTitle: `ins-custom-feature-title-${ variationId }`,
        featureDescription: `ins-custom-feature-description-${ variationId }`,
        title: `ins-custom-title-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        overlayActive: `ins-custom-overlay-active-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        features: '.sc-kMiUUc .title-block:first',
        featuresPage: '.description-content:first .sc-ekijXw',
        body: 'body',
        featuresCards: '.description-content:first .sc-ekijXw.bndZwj'
    });

    self.init = () => {
        if (Insider.__external.initCheck189919) {
            Insider.__external.initCheck189919++;

            Insider.fns.onElementLoaded(selectors.featuresCards, () => {
                setTimeout(() => {
                    if (variationId && (Insider.campaign.get(variationId)?.hus ?
                        Insider.storage.get?.('ucd-segment-data')?.[builderId] : variationId)) {
                        if (!Insider.campaign.isControlGroup(variationId)) {
                            self.reset();
                            self.buildCSS();
                            self.cloneFeatures();
                            self.buildHTML();
                            self.setEvents();
                        }

                        Insider.campaign.custom.show(variationId);
                    }
                }, 1500);
            }).listen();
        } else {
            Insider.__external.initCheck189919 = 1;
        }
    };

    self.reset = () => {
        const { style, wrapper, features, clone, overlay, sidebar } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ clone }, ${ overlay }, ${ sidebar }`).remove();
        Insider.dom(features).removeClass(classes.hide);

    };

    self.buildCSS = () => {
        const { wrapper, hide, learnButton, sidebar, sidebarActive, closeButton,
            featuresList, featureItem, featureText, featureTitle, featureDescription, title,
            overlay, overlayActive } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
        }
        ${ hide } {
            display: none !important;
        }
        ${ learnButton } {
            text-decoration: underline;
            white-space: nowrap;
            font-size: 14px;
            color: #347298;
            cursor: pointer;
            font-family: 'FranklinGothicURWBoo';
            font-weight: 400;
        }
        ${ sidebar } {
            position: fixed;
            top: 0;
            right: -400px;
            width: 400px;
            height: 100vh;
            background: #ffffff;
            box-shadow: -2px 0 5px rgba(0, 0, 0, 0.1);
            transition: right 0.3s ease-in-out;
            z-index: 999999;
            display: flex;
            flex-direction: column;
        }
        ${ sidebarActive } {
            right: 0;
        }
        ${ sidebar } header {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 8px;
            border-bottom: 1px solid #e5e5e5;
            padding: 16px 24px;
        }
        ${ sidebar } header h2 {
            line-height: 1.2;
            width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        ${ featuresList } {
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            overflow-y: auto;
            flex-grow: 1;
        }
        ${ featureItem } {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        ${ featureText } {
            flex-grow: 1;
        }
        ${ featureTitle } {
            font-weight: 600;
            margin-bottom: 4px;
            font-size: 16px;
        }
        ${ featureDescription } {
            font-size: 14px;
            line-height: 1.4;
            color: #666666;
        }
        ${ closeButton }:hover {
            background-color: rgba(0, 0, 0, 0.05);
        }
        @media (max-width: 768px) and (orientation: portrait) {
            ${ sidebar } {
                top: auto;
                bottom: -60%;
                left: 0;
                right: auto;
                width: 100%;
                height: 60%;
                box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1);
                transition: bottom 0.3s ease-in-out;
            }
            ${ sidebarActive } {
                right: auto;
                bottom: 0;
            }
        }
        ${ title } {
            font-size: 20px;
        }
        ${ overlay } {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999998;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease-in-out, visibility 0.3s ease-in-out;
        }
        ${ overlayActive } {
            opacity: 1;
            visibility: visible;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.cloneFeatures = () => {
        const { features } = selectors;
        const { clone, hide } = classes;
        const $clone = Insider.dom(features).clone();

        Insider.dom(features).after($clone);

        $clone.addClass(clone);
        Insider.dom(features).addClass(hide);

    };

    self.buildHTML = () => {
        const { wrapper, learnButton, sidebar, closeButton, featuresList, featureItem, featureText, featureTitle,
            featureDescription, title, hide, overlay, goal } = classes;
        const { body, clone, featuresCards } = selectors;
        const { learnButton: learnButtonText, sidebar: { title: sidebarTitle, closeButtonLabel }, features } = config;

        const pageFeatures = self.getFeatures();

        const buttonHtml =
        `<div class="${ wrapper } ${ learnButton } ${ goal }">
            ${ learnButtonText }
        </div>`;

        const featuresHtml = pageFeatures.map((pageFeatureTitle) => {
            const featureConfig = features.find((feature) => feature.title === pageFeatureTitle);
            const description = featureConfig ? featureConfig.description : '';

            return (
                `<li class="${ featureItem }">
                    <div class="${ featureText }">
                        <p class="${ featureTitle }">${ pageFeatureTitle }</p>
                        <p class="${ featureDescription }">${ description }</p>
                    </div>
                </li>`
            );
        }).join('');

        const sidebarHtml =
        `<div class="${ sidebar }">
            <header>
                <h2 class="${ title }">${ sidebarTitle }</h2>
                <button type="button" class="${ closeButton }" aria-label="${ closeButtonLabel }">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            </header>
            <ul class="${ featuresList }">
                ${ featuresHtml }
            </ul>
        </div>`;

        const overlayHtml = `<div class="${ overlay }"></div>`;

        Insider.dom(clone).append(buttonHtml);
        Insider.dom(clone).find('svg').addClass(hide);
        Insider.dom(body).append(`${ overlayHtml } ${ sidebarHtml }`);
        Insider.dom(featuresCards).addClass(goal);
    };

    self.getFeatures = () => {
        let features = [];

        Insider.dom(selectors.featuresPage).accessNodes(($node) => {
            features = [...features, Insider.dom($node).text().trim()];
        });

        return features;
    };

    self.setEvents = () => {
        const { learnButton, featuresCards, closeButton, overlay } = selectors;

        Insider.eventManager.once(`click.learn:more:button:${ variationId }`, `${ learnButton }, ${ featuresCards }`,
            () => {
                self.openPanel();
            });

        Insider.eventManager.on(`click.close:button:${ variationId }`, closeButton, (event) => {
            event.stopPropagation();

            self.closePanel();
        });

        Insider.eventManager.on(`click.overlay:close:${ variationId }`, overlay, () => {
            self.closePanel();
        });
    };

    self.openPanel = () => {
        const { sidebar, overlay } = selectors;
        const { sidebarActive, overlayActive } = classes;

        Insider.dom(sidebar).addClass(sidebarActive);
        Insider.dom(overlay).addClass(overlayActive);
    };

    self.closePanel = () => {
        const { sidebar, overlay } = selectors;
        const { sidebarActive, overlayActive } = classes;

        Insider.dom(sidebar).removeClass(sidebarActive);
        Insider.dom(overlay).removeClass(overlayActive);
    };

    self.init();
})({});
/* OPT-189919 END */