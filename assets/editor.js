
(function (wp) {
    const { registerPlugin } = wp.plugins;

    const {
        PluginSidebar,
        PluginSidebarMoreMenuItem
    } = wp.editor;

    const {
        createElement,
        useState,
        Fragment
    } = wp.element;

    const {
        PanelBody,
        SelectControl,
        Button
    } = wp.components;

    // Headline collections
    const headlinePacks = {
        chaotic: [
            "Your Blog Is Not Boring. Your Headline Just Needs Therapy.",
            "I Challenged Google With This Strategy. It Got Awkward.",
            "This Marketing Strategy Has Absolutely No Business Working.",
            "Your Competitors Are Winning. And Honestly, It's Getting Embarrassing.",
            "I Tried This SEO Trick. Google Was Not Ready."
        ],

        funny: [
            "I Tried Writing a Blog Without Coffee. Here's What Happened.",
            "My Content Strategy Needs a Vacation. Yours Might Too.",
            "Writing Headlines: 10% Creativity, 90% Existential Crisis.",
            "Why Is Everyone Obsessed With SEO? Asking for a Friend.",
            "My Blog Has More Commitment Issues Than I Do."
        ],

        professional: [
            "A Practical Guide to Building a Stronger Content Strategy",
            "What Every Content Marketer Should Know About SEO",
            "The Strategy Behind More Effective Blog Content",
            "How to Create Content That Connects With Your Audience",
            "5 Ways to Improve Your Digital Marketing Strategy"
        ],

        dramatic: [
            "Everything You Know About Content Marketing Is About to Change.",
            "One Headline. One Mistake. A Very Different Marketing Strategy.",
            "The Content Marketing Mistake Nobody Saw Coming.",
            "This One Strategy Changed Everything.",
            "Your Content Is Losing Attention. Here's Why."
        ]
    };

    // Main plugin component
    function HeadlineRoulette() {
        const [style, setStyle] = useState("chaotic");
        const [headline, setHeadline] = useState("");
        const [lastHeadline, setLastHeadline] = useState("");

        // Generate a random headline
        function spinRoulette() {
            const headlines = headlinePacks[style];

            let randomHeadline;

            do {
                randomHeadline =
                    headlines[
                        Math.floor(Math.random() * headlines.length)
                    ];
            } while (
                headlines.length > 1 &&
                randomHeadline === lastHeadline
            );

            setHeadline(randomHeadline);
            setLastHeadline(randomHeadline);
        }

        // Insert headline into WordPress post title
        function insertHeadline() {
            if (!headline) {
                return;
            }

            wp.data.dispatch("core/editor").editPost({
                title: headline
            });
        }

        return createElement(
            Fragment,
            null,

            // Menu item to open the sidebar
            createElement(
                PluginSidebarMoreMenuItem,
                {
                    target: "headline-roulette"
                },
                "🎰 Headline Roulette"
            ),

            // Plugin sidebar
            createElement(
                PluginSidebar,
                {
                    name: "headline-roulette",
                    title: "🎰 Headline Roulette",
                    icon: "random"
                },

                createElement(
                    PanelBody,
                    {
                        title: "Your Creative Headline Generator",
                        initialOpen: true
                    },

                    createElement(
                        "p",
                        {
                            className: "hr-description"
                        },
                        "Stuck with a boring headline? Let's fix that."
                    ),

                    // Headline style selector
                    createElement(
                        SelectControl,
                        {
                            label: "Choose your headline style",
                            value: style,

                            options: [
                                {
                                    label: "💀 Chaotic",
                                    value: "chaotic"
                                },
                                {
                                    label: "😂 Funny",
                                    value: "funny"
                                },
                                {
                                    label: "🤓 Professional",
                                    value: "professional"
                                },
                                {
                                    label: "🔥 Dramatic",
                                    value: "dramatic"
                                }
                            ],

                            onChange: function (value) {
                                setStyle(value);
                                setHeadline("");
                                setLastHeadline("");
                            }
                        }
                    ),

                    // Generated headline display
                    createElement(
                        "div",
                        {
                            className: "hr-headline-box"
                        },

                        createElement(
                            "span",
                            {
                                className: "hr-label"
                            },
                            "YOUR RANDOM HEADLINE"
                        ),

                        createElement(
                            "p",
                            {
                                className: "hr-headline"
                            },
                            headline ||
                            "Your next great headline is waiting..."
                        )
                    ),

                    // Spin button
                    createElement(
                        Button,
                        {
                            variant: "primary",
                            className: "hr-spin-button",
                            onClick: spinRoulette
                        },
                        "🎰 SPIN THE ROULETTE"
                    ),

                    // Insert button
                    createElement(
                        Button,
                        {
                            variant: "secondary",
                            className: "hr-insert-button",
                            onClick: insertHeadline,
                            disabled: !headline
                        },
                        "Insert into Post Title"
                    )
                )
            )
        );
    }

    // Register the plugin
    registerPlugin("headline-roulette", {
        render: HeadlineRoulette
    });

})(window.wp);
