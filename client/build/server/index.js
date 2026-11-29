import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Link, Links, Meta, NavLink, Navigate, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, useLocation, useNavigate, useParams } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { Toaster, toast } from "sonner";
import TimePicker from "react-time-picker";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
// src/services/api.ts
var api = axios.create({
	baseURL: "http://localhost:3000/api",
	withCredentials: true
});
// src/context/AuthContext.tsx
var AuthContext = createContext(void 0);
var AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		const getCurrentUser = async () => {
			try {
				const response = await api.get("/auth/me");
				setUser(response.data.user);
			} catch (error) {
				setUser(null);
				console.error("Failed to fetch user data");
			} finally {
				setLoading(false);
			}
		};
		getCurrentUser();
	}, []);
	return /* @__PURE__ */ jsx(AuthContext.Provider, {
		value: {
			user,
			setUser,
			loading
		},
		children
	});
};
var useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) throw new Error("useAuth must be used within an AuthProvider");
	return context;
};
// src/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	Layout: () => Layout,
	default: () => root_default
});
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "UTF-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {}),
			/* @__PURE__ */ jsx("link", {
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			}),
			/* @__PURE__ */ jsx("link", {
				href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
				rel: "stylesheet"
			})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			children,
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
var root_default = UNSAFE_withComponentProps(function Root() {
	return /* @__PURE__ */ jsxs(AuthProvider, { children: [/* @__PURE__ */ jsx(Toaster, {
		position: "top-right",
		richColors: true
	}), /* @__PURE__ */ jsx(Outlet, {})] });
});
var LandingPage_module_default = {
	landingPage: "_landingPage_kpex9_1",
	navBar: "_navBar_kpex9_35",
	logo: "_logo_kpex9_71",
	navLinks: "_navLinks_kpex9_85",
	loginButton: "_loginButton_kpex9_107",
	navActions: "_navActions_kpex9_129",
	primaryButton: "_primaryButton_kpex9_143",
	secondaryButton: "_secondaryButton_kpex9_145",
	hero: "_hero_kpex9_219",
	heroContent: "_heroContent_kpex9_249",
	eyebrow: "_eyebrow_kpex9_259",
	sectionHeading: "_sectionHeading_kpex9_293",
	heroDescription: "_heroDescription_kpex9_303",
	heroActions: "_heroActions_kpex9_317",
	heroNote: "_heroNote_kpex9_331",
	aboutSection: "_aboutSection_kpex9_367",
	howItWorksSection: "_howItWorksSection_kpex9_395",
	stepsGrid: "_stepsGrid_kpex9_403",
	stepCard: "_stepCard_kpex9_415",
	stepNumber: "_stepNumber_kpex9_427",
	featuresSection: "_featuresSection_kpex9_469",
	featuresScroll: "_featuresScroll_kpex9_479",
	featureCard: "_featureCard_kpex9_501",
	featureIcon: "_featureIcon_kpex9_545",
	footer: "_footer_kpex9_645",
	footerTop: "_footerTop_kpex9_655",
	footerBrand: "_footerBrand_kpex9_669",
	footerLinks: "_footerLinks_kpex9_687",
	footerBottom: "_footerBottom_kpex9_763"
};
// src/pages/LandingPage/LandingPage.tsx
var LandingPage_exports = /* @__PURE__ */ __exportAll({
	default: () => LandingPage_default,
	meta: () => meta$6
});
var meta$6 = () => {
	return [
		{ title: "QuickShift | Free Staff Rota Software For Small Businesses" },
		{
			name: "description",
			content: "Simplify staff scheduling with QuickShift. Create weekly staff rotas, manage employee availability and organise shifts with free, easy-to-use staff scheduling and rota software."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/"
		},
		{
			property: "og:title",
			content: "QuickShift | Free Staff Rota & Scheduling Software"
		},
		{
			property: "og:description",
			content: "Simplify staff scheduling with QuickShift. Create weekly staff rotas, manage employee availability and organise shifts with free, easy-to-use staff scheduling and rota software."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Your page title"
		},
		{
			name: "twitter:description",
			content: "Your page description"
		}
	];
};
var LandingPage = () => {
	return /* @__PURE__ */ jsxs("main", {
		className: LandingPage_module_default.landingPage,
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: LandingPage_module_default.navBar,
				children: [
					/* @__PURE__ */ jsx(Link, {
						to: "/",
						className: LandingPage_module_default.logo,
						children: "QuickShift"
					}),
					/* @__PURE__ */ jsxs("nav", {
						className: LandingPage_module_default.navLinks,
						children: [
							/* @__PURE__ */ jsx("a", {
								href: "#how-it-works",
								children: "How it works"
							}),
							" |",
							/* @__PURE__ */ jsx("a", {
								href: "#features",
								children: "Features"
							}),
							" |",
							/* @__PURE__ */ jsx("a", {
								href: "#about",
								children: "About"
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: LandingPage_module_default.navActions,
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/login",
							className: LandingPage_module_default.loginButton,
							children: "Log in"
						}), /* @__PURE__ */ jsx(Link, {
							to: "/register",
							className: LandingPage_module_default.primaryButton,
							children: "Get Started"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: LandingPage_module_default.hero,
				children: /* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.heroContent,
					children: [
						/* @__PURE__ */ jsx("span", {
							className: LandingPage_module_default.eyebrow,
							children: "SIMPLE SHIFT MANAGEMENT"
						}),
						/* @__PURE__ */ jsxs("h1", { children: [
							"Simple staff rota management. ",
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("span", { children: "Simpler than ever." })
						] }),
						/* @__PURE__ */ jsx("p", {
							className: LandingPage_module_default.heroDescription,
							children: "Create weekly timetables and organise employee availability in one place."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: LandingPage_module_default.heroActions,
							children: [/* @__PURE__ */ jsxs(Link, {
								to: "/register",
								className: LandingPage_module_default.primaryButton,
								children: ["Get Started for free ", /* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "→"
								})]
							}), /* @__PURE__ */ jsx("a", {
								href: "#features",
								className: LandingPage_module_default.secondaryButton,
								children: "Explore Features"
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: LandingPage_module_default.heroNote,
							children: "Built for small businesses."
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				className: LandingPage_module_default.howItWorksSection,
				id: "how-it-works",
				children: [/* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.sectionHeading,
					children: [
						/* @__PURE__ */ jsx("span", {
							className: LandingPage_module_default.eyebrow,
							children: "GETTING STARTED"
						}),
						/* @__PURE__ */ jsxs("h2", { children: [
							"Scheduling made ",
							/* @__PURE__ */ jsx("span", { children: "straightforward." }),
							" "
						] }),
						/* @__PURE__ */ jsx("p", { children: "Get your team's schedule organised in a few simple steps." })
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.stepsGrid,
					children: [
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.stepCard,
							children: [
								/* @__PURE__ */ jsx("span", {
									className: LandingPage_module_default.stepNumber,
									children: "01"
								}),
								/* @__PURE__ */ jsx("h3", { children: "Setting up your account" }),
								/* @__PURE__ */ jsx("p", { children: "Sign up or continue as a guest." })
							]
						}),
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.stepCard,
							children: [
								/* @__PURE__ */ jsx("span", {
									className: LandingPage_module_default.stepNumber,
									children: "02"
								}),
								/* @__PURE__ */ jsx("h3", { children: "Create employee profiles" }),
								/* @__PURE__ */ jsx("p", { children: "Add your employees and their availabilities." })
							]
						}),
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.stepCard,
							children: [
								/* @__PURE__ */ jsx("span", {
									className: LandingPage_module_default.stepNumber,
									children: "03"
								}),
								/* @__PURE__ */ jsx("h3", { children: "Build your timetables" }),
								/* @__PURE__ */ jsx("p", { children: "Assign shifts using your team's availability." })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: LandingPage_module_default.featuresSection,
				id: "features",
				children: [/* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.sectionHeading,
					children: [/* @__PURE__ */ jsx("span", {
						className: LandingPage_module_default.eyebrow,
						children: "WHAT YOU CAN DO"
					}), /* @__PURE__ */ jsxs("h2", { children: [
						"Everything to help you ",
						/* @__PURE__ */ jsx("br", {}),
						/* @__PURE__ */ jsx("span", { children: "manage your team's shifts." })
					] })]
				}), /* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.featuresScroll,
					children: [
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.featureCard,
							children: [
								/* @__PURE__ */ jsx("div", {
									className: LandingPage_module_default.featureVisual,
									children: /* @__PURE__ */ jsx("div", {
										className: LandingPage_module_default.featureIcon,
										children: "👥"
									})
								}),
								/* @__PURE__ */ jsxs("h3", { children: [/* @__PURE__ */ jsx("span", { children: "✓" }), "Manage employee availabilties"] }),
								/* @__PURE__ */ jsx("p", { children: "Keep track of when your employees are available to work." })
							]
						}),
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.featureCard,
							children: [
								/* @__PURE__ */ jsx("div", {
									className: LandingPage_module_default.featureVisual,
									children: /* @__PURE__ */ jsx("div", {
										className: LandingPage_module_default.featureIcon,
										children: "📅"
									})
								}),
								/* @__PURE__ */ jsxs("h3", { children: [/* @__PURE__ */ jsx("span", { children: "✓" }), " Create your timetables intuitively"] }),
								/* @__PURE__ */ jsx("p", { children: "Organise weekly employee shifts and build staff rotas around your team's availabilities." })
							]
						}),
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.featureCard,
							children: [
								/* @__PURE__ */ jsx("div", {
									className: LandingPage_module_default.featureVisual,
									children: /* @__PURE__ */ jsx("div", {
										className: LandingPage_module_default.featureIcon,
										children: "🗓️"
									})
								}),
								/* @__PURE__ */ jsxs("h3", { children: [/* @__PURE__ */ jsx("span", { children: "✓" }), "Duplicate existing timetables"] }),
								/* @__PURE__ */ jsx("p", { children: "To save time for your next timetable." })
							]
						}),
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.featureCard,
							children: [
								/* @__PURE__ */ jsx("div", {
									className: LandingPage_module_default.featureVisual,
									children: /* @__PURE__ */ jsx("div", {
										className: LandingPage_module_default.featureIcon,
										children: "🗓️"
									})
								}),
								/* @__PURE__ */ jsxs("h3", { children: [/* @__PURE__ */ jsx("span", { children: "✓" }), "Download and share your timetables"] }),
								/* @__PURE__ */ jsx("p", { children: "Easily download your weekly staff schedules and share them with your employees." })
							]
						}),
						/* @__PURE__ */ jsxs("article", {
							className: LandingPage_module_default.featureCard,
							children: [
								/* @__PURE__ */ jsx("div", {
									className: LandingPage_module_default.featureIcon,
									children: "🗓️"
								}),
								/* @__PURE__ */ jsx("h3", { children: "...And so much more planned" }),
								/* @__PURE__ */ jsx("p", { children: "Reach out to add any specific features you want to this list!" })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: LandingPage_module_default.aboutSection,
				id: "about",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: LandingPage_module_default.eyebrow,
						children: "ABOUT QUICKSHIFT"
					}),
					/* @__PURE__ */ jsxs("h2", { children: [
						"Good scheduling ",
						/* @__PURE__ */ jsx("br", {}),
						"shouldn't be complicated."
					] }),
					/* @__PURE__ */ jsx("p", { children: "QuickShift was created with a simple idea: managing a team's shifts shouldn't take more effort than it needs to." }),
					/* @__PURE__ */ jsx("p", { children: "I'm building a straightforward way for small businesses to organise their employees and manage their schedules." }),
					/* @__PURE__ */ jsx("p", { children: "My goal is to make shift management simpler, clearer and less time-consuming." })
				]
			}),
			/* @__PURE__ */ jsxs("footer", {
				className: LandingPage_module_default.footer,
				children: [/* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.footerTop,
					children: [/* @__PURE__ */ jsxs("div", {
						className: LandingPage_module_default.footerBrand,
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/",
							className: LandingPage_module_default.logo,
							children: "QuickShift"
						}), /* @__PURE__ */ jsx("p", { children: "A simpler way to manage your team's shifts." })]
					}), /* @__PURE__ */ jsxs("div", {
						className: LandingPage_module_default.footerLinks,
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h4", { children: "Explore" }),
								/* @__PURE__ */ jsx("a", {
									href: "#features",
									children: "Features"
								}),
								/* @__PURE__ */ jsx("a", {
									href: "#how-it-works",
									children: "How it works"
								}),
								/* @__PURE__ */ jsx("a", {
									href: "#about",
									children: "About"
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h4", { children: "Account" }),
								/* @__PURE__ */ jsx(Link, {
									to: "/login",
									children: "Log in"
								}),
								/* @__PURE__ */ jsx(Link, {
									to: "/register",
									children: "Get Started"
								})
							] }),
							/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
								href: "mailto:quickshiftsupport@gmail.com",
								children: "quickshiftsupport@gmail.com"
							}) })
						]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: LandingPage_module_default.footerBottom,
					children: [/* @__PURE__ */ jsxs("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" QuickShift. All rights reserved."
					] }), /* @__PURE__ */ jsx("p", { children: "Built to make scheduling simpler." })]
				})]
			})
		]
	});
};
var LandingPage_default = UNSAFE_withComponentProps(LandingPage);
var SEOLayout_module_default = {
	page: "_page_szeun_1",
	navbar: "_navbar_szeun_15",
	logo: "_logo_szeun_33",
	navLinks: "_navLinks_szeun_47",
	footerLinks: "_footerLinks_szeun_59",
	navActions: "_navActions_szeun_81",
	loginButton: "_loginButton_szeun_93",
	primaryButton: "_primaryButton_szeun_105",
	hero: "_hero_szeun_143",
	heroContent: "_heroContent_szeun_155",
	eyebrow: "_eyebrow_szeun_165",
	content: "_content_szeun_219",
	cta: "_cta_szeun_293",
	footer: "_footer_szeun_59"
};
// src/pages/SEOPages/SEOLayout.tsx
var SEOPageLayout = ({ eyebrow, title, description, children }) => {
	return /* @__PURE__ */ jsxs("main", {
		className: SEOLayout_module_default.page,
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: SEOLayout_module_default.navbar,
				children: [
					/* @__PURE__ */ jsx(Link, {
						to: "/",
						className: SEOLayout_module_default.logo,
						children: "QuickShift"
					}),
					/* @__PURE__ */ jsxs("nav", {
						className: SEOLayout_module_default.navLinks,
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/features",
							children: "Features"
						}), /* @__PURE__ */ jsx(Link, {
							to: "/staff-rota-software",
							children: "Staff Rota Software"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: SEOLayout_module_default.navActions,
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/login",
							className: SEOLayout_module_default.loginButton,
							children: "Log in"
						}), /* @__PURE__ */ jsx(Link, {
							to: "/register",
							className: SEOLayout_module_default.primaryButton,
							children: "Get Started"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: SEOLayout_module_default.hero,
				children: /* @__PURE__ */ jsxs("div", {
					className: SEOLayout_module_default.heroContent,
					children: [
						/* @__PURE__ */ jsx("span", {
							className: SEOLayout_module_default.eyebrow,
							children: eyebrow
						}),
						/* @__PURE__ */ jsx("h1", { children: title }),
						/* @__PURE__ */ jsx("p", { children: description }),
						/* @__PURE__ */ jsxs(Link, {
							to: "/register",
							className: SEOLayout_module_default.primaryButton,
							children: ["Get Started for free ", /* @__PURE__ */ jsx("span", { children: "→" })]
						})
					]
				})
			}),
			/* @__PURE__ */ jsx("article", {
				className: SEOLayout_module_default.content,
				children
			}),
			/* @__PURE__ */ jsxs("section", {
				className: SEOLayout_module_default.cta,
				children: [
					/* @__PURE__ */ jsx("h2", { children: "Ready to simplify your staff scheduling?" }),
					/* @__PURE__ */ jsx("p", { children: "Organise employee availability and create weekly staff rotas with QuickShift." }),
					/* @__PURE__ */ jsx(Link, {
						to: "/register",
						className: SEOLayout_module_default.primaryButton,
						children: "Get Started for free →"
					})
				]
			}),
			/* @__PURE__ */ jsxs("footer", {
				className: SEOLayout_module_default.footer,
				children: [/* @__PURE__ */ jsxs("div", {
					className: SEOLayout_module_default.footerTop,
					children: [/* @__PURE__ */ jsxs("div", {
						className: SEOLayout_module_default.footerBrand,
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/",
							className: SEOLayout_module_default.logo,
							children: "QuickShift"
						}), /* @__PURE__ */ jsx("p", { children: "A simpler way to manage your team's shifts." })]
					}), /* @__PURE__ */ jsxs("div", {
						className: SEOLayout_module_default.footerLinks,
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h4", { children: "Explore" }),
								/* @__PURE__ */ jsx("a", {
									href: "#features",
									children: "Features"
								}),
								/* @__PURE__ */ jsx("a", {
									href: "#how-it-works",
									children: "How it works"
								}),
								/* @__PURE__ */ jsx("a", {
									href: "#about",
									children: "About"
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h4", { children: "Account" }),
								/* @__PURE__ */ jsx(Link, {
									to: "/login",
									children: "Log in"
								}),
								/* @__PURE__ */ jsx(Link, {
									to: "/register",
									children: "Get Started"
								})
							] }),
							/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
								href: "mailto:quickshiftsupport@gmail.com",
								children: "quickshiftsupport@gmail.com"
							}) })
						]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: SEOLayout_module_default.footerBottom,
					children: [/* @__PURE__ */ jsxs("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" QuickShift. All rights reserved."
					] }), /* @__PURE__ */ jsx("p", { children: "Built to make scheduling simpler." })]
				})]
			})
		]
	});
};
// src/pages/SEOPages/Features.tsx
var Features_exports = /* @__PURE__ */ __exportAll({
	default: () => Features_default,
	meta: () => meta$5
});
var meta$5 = () => {
	return [
		{ title: "Staff Scheduling Features | QuickShift" },
		{
			name: "description",
			content: "Discover QuickShift's staff scheduling features, including employee availability management, weekly rotas and timetable sharing."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/features"
		},
		{
			property: "og:title",
			content: "Staff Scheduling Features | QuickShift"
		},
		{
			property: "og:description",
			content: "Discover simple staff scheduling features with QuickShift."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/features"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Your page title"
		},
		{
			name: "twitter:description",
			content: "Your page description"
		}
	];
};
var Features = () => {
	return /* @__PURE__ */ jsxs(SEOPageLayout, {
		eyebrow: "QUICKSHIFT FEATURES",
		title: "Everything you need to manage your staff rotas",
		description: "QuickShift makes it easier for small businesses to organise employee availability, create weekly schedules and manage staff shifts in one place.",
		children: [
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Simple staff rota management" }),
				/* @__PURE__ */ jsx("p", { children: "Managing employee schedules doesn't need to involve complicated spreadsheets or constantly switching between different tools." }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift provides a straightforward way to organise your employees, manage their availability and create weekly staff rotas." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Manage employee availability" }),
				/* @__PURE__ */ jsx("p", { children: "Keep track of when your employees are available to work throughout the week." }),
				/* @__PURE__ */ jsx("p", { children: "Record employee availability and use that information when organising your weekly schedules." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Create weekly staff timetables" }),
				/* @__PURE__ */ jsx("p", { children: "Build weekly employee schedules using an intuitive timetable interface." }),
				/* @__PURE__ */ jsx("p", { children: "Organise shifts across different days and employees, making it easier to see how your team is scheduled." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Duplicate existing timetables" }), /* @__PURE__ */ jsx("p", { children: "Avoid starting from scratch every week. Duplicate an existing timetable to create a new schedule more efficiently." })] }),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Manage employee time off" }), /* @__PURE__ */ jsx("p", { children: "Keep track of employee time-off information alongside your scheduling process." })] }),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Download and share schedules" }), /* @__PURE__ */ jsx("p", { children: "Download your completed staff timetables as PDFs so that you can distribute schedules to your team." })] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Designed for small businesses" }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift focuses on making everyday staff scheduling straightforward." }),
				/* @__PURE__ */ jsx("p", { children: "Whether you manage a small restaurant, shop or another business with employees working different shifts, QuickShift aims to make organising your team's schedules simpler." })
			] })
		]
	});
};
var Features_default = UNSAFE_withComponentProps(Features);
// src/pages/SEOPages/StaffRotaSoftware.tsx
var StaffRotaSoftware_exports = /* @__PURE__ */ __exportAll({
	default: () => StaffRotaSoftware_default,
	meta: () => meta$4
});
var meta$4 = () => {
	return [
		{ title: "Staff Rota Software For Small Businesses | QuickShift" },
		{
			name: "description",
			content: "Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/staff-rota-software"
		},
		{
			property: "og:title",
			content: "Staff Rota Software For Small Businesses | QuickShift"
		},
		{
			property: "og:description",
			content: "Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/staff-rota-software"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Your page title"
		},
		{
			name: "twitter:description",
			content: "Your page description"
		}
	];
};
var StaffRotaSoftware = () => {
	return /* @__PURE__ */ jsxs(SEOPageLayout, {
		eyebrow: "STAFF ROTA SOFTWARE",
		title: "Simplify staff scheduling with QuickShift",
		description: "Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses.",
		children: [
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "What is staff rota software?" }),
				/* @__PURE__ */ jsx("p", { children: "Staff rota software helps businesses organise employee working schedules. Instead of manually managing shifts through spreadsheets or paper timetables, managers can use scheduling software to organise their team's working hours in one place." }),
				/* @__PURE__ */ jsx("p", { children: "A well-organised staff rota makes it easier to understand who is working, when employees are scheduled and how shifts are distributed throughout the week." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Why use staff scheduling software?" }),
				/* @__PURE__ */ jsx("p", { children: "Managing staff schedules manually can become increasingly difficult as a business grows. Changes in employee availability, time off and working hours can make maintaining a rota unnecessarily time-consuming." }),
				/* @__PURE__ */ jsx("p", { children: "Staff scheduling software helps bring this information together, making it easier to organise shifts and maintain a clear overview of your team." }),
				/* @__PURE__ */ jsxs("ul", { children: [
					/* @__PURE__ */ jsx("li", { children: "Keep employee schedules organised." }),
					/* @__PURE__ */ jsx("li", { children: "Manage employee availability." }),
					/* @__PURE__ */ jsx("li", { children: "Build weekly staff rotas." }),
					/* @__PURE__ */ jsx("li", { children: "Keep track of employee time off." }),
					/* @__PURE__ */ jsx("li", { children: "Share completed schedules with your team." })
				] })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "How QuickShift helps small businesses" }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift is designed to make staff rota management more straightforward." }),
				/* @__PURE__ */ jsx("p", { children: "Managers can create employee profiles, record availability, organise shifts and build weekly timetables through one simple interface." }),
				/* @__PURE__ */ jsx("p", { children: "Rather than maintaining multiple spreadsheets, QuickShift provides a central place to organise your team's schedules." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Who can benefit from QuickShift?" }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift is being developed with small businesses in mind, particularly those where employees work different shifts throughout the week." }),
				/* @__PURE__ */ jsxs("ul", { children: [
					/* @__PURE__ */ jsx("li", { children: "Restaurants and cafes." }),
					/* @__PURE__ */ jsx("li", { children: "Takeaways and food businesses." }),
					/* @__PURE__ */ jsx("li", { children: "Independent retail shops." }),
					/* @__PURE__ */ jsx("li", { children: "Small hospitality businesses." }),
					/* @__PURE__ */ jsx("li", { children: "Other businesses managing shift-based employees." })
				] })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Get started with QuickShift" }), /* @__PURE__ */ jsx("p", { children: "Start organising your employees and building weekly staff rotas with QuickShift." })] })
		]
	});
};
var StaffRotaSoftware_default = UNSAFE_withComponentProps(StaffRotaSoftware);
// src/pages/SEOPages/HowToManageEmployeeAvailability.tsx
var HowToManageEmployeeAvailability_exports = /* @__PURE__ */ __exportAll({
	default: () => HowToManageEmployeeAvailability_default,
	meta: () => meta$3
});
var meta$3 = () => {
	return [
		{ title: "How to manage employee availability effectively | QuickShift" },
		{
			name: "description",
			content: "Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/how-to-manage-employee-availability"
		},
		{
			property: "og:title",
			content: "How to manage employee availability effectively | QuickShift"
		},
		{
			property: "og:description",
			content: "Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/how-to-manage-employee-availability"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Your page title"
		},
		{
			name: "twitter:description",
			content: "Your page description"
		}
	];
};
var HowToManageEmployeeAvailability = () => {
	return /* @__PURE__ */ jsxs(SEOPageLayout, {
		eyebrow: "STAFF SCHEDULING GUIDE",
		title: "How to manage employee availability effectively",
		description: "Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business.",
		children: [
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Why is employee availability important?" }),
				/* @__PURE__ */ jsx("p", { children: "Understanding when employees are available to work is an important part of creating an effective staff rota." }),
				/* @__PURE__ */ jsx("p", { children: "Without a clear record of availability, managers may spend unnecessary time checking working preferences, resolving scheduling conflicts and making changes to existing timetables." }),
				/* @__PURE__ */ jsx("p", { children: "Keeping availability organised helps make the scheduling process more predictable." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "1. Establish employee availability" }),
				/* @__PURE__ */ jsx("p", { children: "Start by understanding when each employee is generally available to work." }),
				/* @__PURE__ */ jsx("p", { children: "Consider:" }),
				/* @__PURE__ */ jsxs("ul", { children: [
					/* @__PURE__ */ jsx("li", { children: "Which days employees can work." }),
					/* @__PURE__ */ jsx("li", { children: "Which times employees are available." }),
					/* @__PURE__ */ jsx("li", { children: "Any regular commitments affecting availability." }),
					/* @__PURE__ */ jsx("li", { children: "Changes to availability throughout the week." })
				] })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "2. Keep availability information organised" }),
				/* @__PURE__ */ jsx("p", { children: "Avoid relying entirely on messages or verbal conversations to remember when employees can work." }),
				/* @__PURE__ */ jsx("p", { children: "Maintaining a central record makes it easier to reference availability when creating new staff schedules." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "3. Consider employee time off" }),
				/* @__PURE__ */ jsx("p", { children: "Regular availability and requested time off are two different things." }),
				/* @__PURE__ */ jsx("p", { children: "When organising a staff rota, remember to account for employees who are unavailable due to holidays, appointments or other commitments." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "4. Review availability before creating a rota" }),
				/* @__PURE__ */ jsx("p", { children: "Before assigning shifts, review your employees' availability for the period you're scheduling." }),
				/* @__PURE__ */ jsx("p", { children: "This can help reduce unnecessary changes and avoid assigning shifts that employees cannot reasonably work." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "5. Use scheduling software to stay organised" }),
				/* @__PURE__ */ jsx("p", { children: "Managing availability becomes more difficult when information is scattered across different spreadsheets, messages and documents." }),
				/* @__PURE__ */ jsx("p", { children: "Staff scheduling software such as QuickShift provides a central place to record employee availability and organise weekly timetables." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Final thoughts" }),
				/* @__PURE__ */ jsx("p", { children: "Effective employee availability management starts with clear communication and organised information." }),
				/* @__PURE__ */ jsx("p", { children: "By keeping availability up to date and reviewing it before creating schedules, managers can make the rota planning process considerably simpler." })
			] })
		]
	});
};
var HowToManageEmployeeAvailability_default = UNSAFE_withComponentProps(HowToManageEmployeeAvailability);
// src/pages/SEOPages/HowToCreateWeeklyStaffRotas.tsx
var HowToCreateWeeklyStaffRotas_exports = /* @__PURE__ */ __exportAll({
	default: () => HowToCreateWeeklyStaffRotas_default,
	meta: () => meta$2
});
var meta$2 = () => {
	return [
		{ title: "How to create a weekly staff rota | QuickShift" },
		{
			name: "description",
			content: "Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/how-to-create-weekly-staff-rotas"
		},
		{
			property: "og:title",
			content: "How to create a weekly staff rota | QuickShift"
		},
		{
			property: "og:description",
			content: "Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/how-to-create-weekly-staff-rotas"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Your page title"
		},
		{
			name: "twitter:description",
			content: "Your page description"
		}
	];
};
var HowToCreateWeeklyStaffRotas = () => {
	return /* @__PURE__ */ jsxs(SEOPageLayout, {
		eyebrow: "STAFF SCHEDULING GUIDE",
		title: "How to create a weekly staff rota",
		description: "Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively.",
		children: [
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "What is a weekly staff rota?" }),
				/* @__PURE__ */ jsx("p", { children: "A weekly staff rota is a schedule showing which employees are working on particular days and at what times." }),
				/* @__PURE__ */ jsx("p", { children: "Businesses use staff rotas to organise working hours, coordinate employees and ensure their teams are scheduled appropriately throughout the week." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "1. Understand your staffing requirements" }),
				/* @__PURE__ */ jsx("p", { children: "Before creating a rota, establish how many employees you need and when they are required to work." }),
				/* @__PURE__ */ jsx("p", { children: "Consider your business's opening hours, expected workload and the responsibilities that need covering." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "2. Check employee availability" }),
				/* @__PURE__ */ jsx("p", { children: "Review when your employees are available before assigning shifts." }),
				/* @__PURE__ */ jsx("p", { children: "Account for regular availability, requested time off and any other commitments that could affect their working hours." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "3. Assign employee shifts" }),
				/* @__PURE__ */ jsx("p", { children: "Begin assigning employees to the shifts that need covering throughout the week." }),
				/* @__PURE__ */ jsx("p", { children: "Try to distribute working hours fairly while considering employee availability, experience and business requirements." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "4. Review the completed rota" }),
				/* @__PURE__ */ jsx("p", { children: "Before finalising your schedule, review the entire week." }),
				/* @__PURE__ */ jsxs("ul", { children: [
					/* @__PURE__ */ jsx("li", { children: "Check that all required shifts are covered." }),
					/* @__PURE__ */ jsx("li", { children: "Look for overlapping employee shifts." }),
					/* @__PURE__ */ jsx("li", { children: "Review employee availability." }),
					/* @__PURE__ */ jsx("li", { children: "Check for time-off conflicts." }),
					/* @__PURE__ */ jsx("li", { children: "Consider whether working hours are distributed fairly." })
				] })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "5. Share the rota with your employees" }),
				/* @__PURE__ */ jsx("p", { children: "Once your schedule is complete, make sure employees can access their working hours." }),
				/* @__PURE__ */ jsx("p", { children: "Sharing a clear timetable helps employees understand when they're expected to work and reduces unnecessary confusion." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "6. Make future scheduling easier" }),
				/* @__PURE__ */ jsx("p", { children: "If your business follows similar scheduling patterns each week, you may be able to save time by reusing existing schedules as a starting point." }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift allows managers to duplicate existing timetables, helping reduce repetitive work when preparing future schedules." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Creating staff rotas with QuickShift" }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift provides a straightforward way to organise employee information, manage availability and create weekly staff timetables." }),
				/* @__PURE__ */ jsx("p", { children: "Bring your scheduling process together and spend less time managing your team's working hours." })
			] })
		]
	});
};
var HowToCreateWeeklyStaffRotas_default = UNSAFE_withComponentProps(HowToCreateWeeklyStaffRotas);
// src/pages/SEOPages/CommonStaffSchedulingMistakes.tsx
var CommonStaffSchedulingMistakes_exports = /* @__PURE__ */ __exportAll({
	default: () => CommonStaffSchedulingMistakes_default,
	meta: () => meta$1
});
var meta$1 = () => {
	return [
		{ title: "7 common staff scheduling mistakes to avoid | QuickShift" },
		{
			name: "description",
			content: "Discover common employee scheduling mistakes and learn how better planning and organisation can improve your staff rota management."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/common-staff-scheduling-mistakes"
		},
		{
			property: "og:title",
			content: "7 common staff scheduling mistakes to avoid | QuickShift"
		},
		{
			property: "og:description",
			content: "Discover common employee scheduling mistakes and learn how better planning and organisation can improve your staff rota management."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/common-staff-scheduling-mistakes"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Your page title"
		},
		{
			name: "twitter:description",
			content: "Your page description"
		}
	];
};
var CommonStaffSchedulingMistakes = () => {
	return /* @__PURE__ */ jsxs(SEOPageLayout, {
		eyebrow: "STAFF SCHEDULING GUIDE",
		title: "7 common staff scheduling mistakes to avoid",
		description: "Discover common employee scheduling mistakes and learn how better planning and organisation can improve your staff rota management.",
		children: [
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Why effective staff scheduling matters" }),
				/* @__PURE__ */ jsx("p", { children: "Creating staff schedules is an important responsibility for managers, particularly in businesses where employees work different shifts throughout the week." }),
				/* @__PURE__ */ jsx("p", { children: "Poor scheduling can lead to confusion, unnecessary changes and difficulties maintaining adequate staffing levels." }),
				/* @__PURE__ */ jsx("p", { children: "Here are seven common mistakes worth avoiding." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "1. Ignoring employee availability" }),
				/* @__PURE__ */ jsx("p", { children: "One of the most common scheduling mistakes is assigning shifts without properly considering employee availability." }),
				/* @__PURE__ */ jsx("p", { children: "This can result in employees being assigned shifts they cannot work, creating additional work for managers." }),
				/* @__PURE__ */ jsx("p", { children: "Keep availability information organised and review it before creating your rota." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "2. Creating schedules at the last minute" }),
				/* @__PURE__ */ jsx("p", { children: "Leaving staff scheduling until the last minute can create unnecessary pressure." }),
				/* @__PURE__ */ jsx("p", { children: "Employees may have personal commitments and need sufficient notice to organise their own schedules." }),
				/* @__PURE__ */ jsx("p", { children: "Try to establish a consistent scheduling routine and prepare rotas in advance." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "3. Distributing shifts unfairly" }),
				/* @__PURE__ */ jsx("p", { children: "Consistently assigning undesirable shifts to the same employees can create frustration within a team." }),
				/* @__PURE__ */ jsx("p", { children: "Where practical, consider how shifts and working hours are distributed across your employees." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "4. Forgetting about employee time off" }),
				/* @__PURE__ */ jsx("p", { children: "Employee time off needs to be considered when preparing weekly schedules." }),
				/* @__PURE__ */ jsx("p", { children: "Failing to account for approved holidays or other periods of unavailability can result in scheduling conflicts." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "5. Poor communication" }),
				/* @__PURE__ */ jsx("p", { children: "Even a well-organised rota is ineffective if employees cannot easily access it." }),
				/* @__PURE__ */ jsx("p", { children: "Make sure employees know where to find their schedules and how changes will be communicated." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "6. Relying on scattered spreadsheets and messages" }),
				/* @__PURE__ */ jsx("p", { children: "Managing employee information across multiple documents and conversations can make scheduling unnecessarily complicated." }),
				/* @__PURE__ */ jsx("p", { children: "Keeping employee information, availability and schedules organised in one place can make the process easier to manage." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "7. Failing to review completed schedules" }),
				/* @__PURE__ */ jsx("p", { children: "Before sharing a rota, take the time to review the entire schedule." }),
				/* @__PURE__ */ jsx("p", { children: "Check for missing shifts, overlapping assignments, availability conflicts and uneven distribution of working hours." })
			] }),
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", { children: "Making staff scheduling simpler" }),
				/* @__PURE__ */ jsx("p", { children: "Avoiding these mistakes starts with good organisation, clear communication and a consistent scheduling process." }),
				/* @__PURE__ */ jsx("p", { children: "QuickShift helps small businesses organise employee availability, create weekly timetables and manage staff schedules in one place." })
			] })
		]
	});
};
var CommonStaffSchedulingMistakes_default = UNSAFE_withComponentProps(CommonStaffSchedulingMistakes);
var Login_module_default = {
	loginPage: "_loginPage_y8meg_1",
	navBar: "_navBar_y8meg_51",
	logo: "_logo_y8meg_87",
	registerButton: "_registerButton_y8meg_103",
	loginContent: "_loginContent_y8meg_147",
	intro: "_intro_y8meg_165",
	eyebrow: "_eyebrow_y8meg_175",
	loginBox: "_loginBox_y8meg_235",
	formHeader: "_formHeader_y8meg_261",
	formGroup: "_formGroup_y8meg_305",
	optional: "_optional_y8meg_329",
	submitButton: "_submitButton_y8meg_397",
	guestButton: "_guestButton_y8meg_399",
	accountPrompt: "_accountPrompt_y8meg_513",
	divider: "_divider_y8meg_549"
};
// src/utils/helper.ts
var timeToMinutes = (time) => {
	const [hours, minutes] = time.split(":").map(Number);
	return hours * 60 + minutes;
};
var dateToDay = (day, date) => {
	const daysOfWeek = [
		"MONDAY",
		"TUESDAY",
		"WEDNESDAY",
		"THURSDAY",
		"FRIDAY",
		"SATURDAY",
		"SUNDAY"
	];
	const newDate = new Date(date);
	newDate.setDate(newDate.getDate() + daysOfWeek.indexOf(day));
	return newDate;
};
var getShiftColour = (shift) => {
	if (!shift) return "shiftRed";
	if (shift.endTime <= "17:00" && shift.endTime > shift.startTime) return "shiftYellow";
	if (shift.startTime >= "17:00") return "shiftBlue";
	return "shiftGreen";
};
var loginValidator = (email, password) => {
	if (!email.trim()) return "Email is required.";
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address.";
	if (!password) return "Password is required.";
	if (password.length < 8) return "Password is incorrect";
	return null;
};
var registrationValidator = (email, password, firstName) => {
	if (!email.trim()) return "Email is required.";
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address.";
	if (!password) return "Password is required.";
	if (password.length < 8) return "Password is incorrect";
	if (!firstName) return "First name is required";
	return null;
};
// src/pages/Auth/Login.tsx
var Login_exports = /* @__PURE__ */ __exportAll({ default: () => Login_default });
var Login = () => {
	const { user, setUser } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	useEffect(() => {
		if (user?.isGuest === false) navigate("/dashboard", { replace: true });
	}, [user, navigate]);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (isSubmitting) return;
		const validationError = loginValidator(email, password);
		if (validationError) {
			toast.error(validationError);
			return;
		}
		setIsSubmitting(true);
		if (user?.isGuest) await api.post("/auth/me/delete");
		const promise = api.post("/auth/login", {
			email: email.trim(),
			password
		});
		toast.promise(promise, {
			loading: "Logging in...",
			success: (response) => {
				setUser(response.data.user);
				navigate("/dashboard", { replace: true });
				return "Logged in successfully!";
			},
			error: (error) => {
				console.error("Login failed:", error);
				return "Login failed. Please check your details and try again.";
			},
			finally: () => setIsSubmitting(false)
		});
	};
	const continueAsGuest = async () => {
		if (isSubmitting) return;
		if (user?.isGuest) {
			navigate("/dashboard", { replace: true });
			return;
		}
		setIsSubmitting(true);
		const promise = api.post("/auth/guest");
		toast.promise(promise, {
			loading: "Continuing as guest...",
			success: (response) => {
				setUser(response.data.user);
				navigate("/dashboard", { replace: true });
				return "Guest registration successfull!";
			},
			error: (error) => {
				console.error("Guest registration failed:", error);
				return "Failed to continue as a guest. Please try again.";
			},
			finally: () => setIsSubmitting(false)
		});
	};
	return /* @__PURE__ */ jsxs("main", {
		className: Login_module_default.loginPage,
		children: [/* @__PURE__ */ jsxs("header", {
			className: Login_module_default.navBar,
			children: [/* @__PURE__ */ jsx(Link, {
				to: "/",
				className: Login_module_default.logo,
				children: "QuickShift"
			}), /* @__PURE__ */ jsx(Link, {
				to: "/register",
				className: Login_module_default.registerButton,
				children: "Create account"
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: Login_module_default.loginContent,
			children: [/* @__PURE__ */ jsxs("section", {
				className: Login_module_default.intro,
				children: [
					/* @__PURE__ */ jsx("span", {
						className: Login_module_default.eyebrow,
						children: "WELCOME BACK"
					}),
					/* @__PURE__ */ jsxs("h1", { children: [
						"Your team. ",
						/* @__PURE__ */ jsx("br", {}),
						/* @__PURE__ */ jsx("span", { children: "Your schedule." })
					] }),
					/* @__PURE__ */ jsxs("p", { children: [
						"Pick up where you left off. ",
						/* @__PURE__ */ jsx("br", {}),
						"Manage your employees, organise your shifts and keep your team's schedule in one place."
					] })
				]
			}), /* @__PURE__ */ jsxs("section", {
				className: Login_module_default.loginBox,
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: Login_module_default.formHeader,
						children: [/* @__PURE__ */ jsx("h2", { children: "Welcome back" }), /* @__PURE__ */ jsx("p", { children: "Enter your details to continue." })]
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit,
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: Login_module_default.formGroup,
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "email",
									children: "Email address"
								}), /* @__PURE__ */ jsx("input", {
									id: "email",
									name: "email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									autoComplete: "email",
									placeholder: "you@example.com",
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: Login_module_default.formGroup,
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "password",
									children: "Password"
								}), /* @__PURE__ */ jsx("input", {
									id: "password",
									name: "password",
									type: "password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									autoComplete: "current-password",
									placeholder: "Enter your password",
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "submit",
								className: Login_module_default.submitButton,
								disabled: isSubmitting,
								children: [isSubmitting ? "Logging in..." : "Log in", /* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "→"
								})]
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: Login_module_default.accountPrompt,
						children: [
							"Don't have an account?",
							" ",
							/* @__PURE__ */ jsx(Link, {
								to: "/register",
								children: "Register instead"
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: Login_module_default.divider,
						children: /* @__PURE__ */ jsx("span", { children: "OR" })
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						className: Login_module_default.guestButton,
						onClick: continueAsGuest,
						disabled: isSubmitting,
						children: ["Continue as a guest", /* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "→"
						})]
					})
				]
			})]
		})]
	});
};
var Login_default = UNSAFE_withComponentProps(Login);
var Register_module_default = {
	registerPage: "_registerPage_1bsgy_1",
	navBar: "_navBar_1bsgy_51",
	logo: "_logo_1bsgy_87",
	loginButton: "_loginButton_1bsgy_101",
	registerContent: "_registerContent_1bsgy_119",
	intro: "_intro_1bsgy_137",
	eyebrow: "_eyebrow_1bsgy_147",
	registerBox: "_registerBox_1bsgy_209",
	formHeader: "_formHeader_1bsgy_235",
	nameFields: "_nameFields_1bsgy_285",
	formGroup: "_formGroup_1bsgy_297",
	optional: "_optional_1bsgy_321",
	submitButton: "_submitButton_1bsgy_389",
	guestButton: "_guestButton_1bsgy_391",
	divider: "_divider_1bsgy_507"
};
// src/pages/Auth/Register.tsx
var Register_exports = /* @__PURE__ */ __exportAll({ default: () => Register_default });
var Register = () => {
	const { user, setUser } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	useEffect(() => {
		if (user?.isGuest === false) navigate("/dashboard", { replace: true });
	}, [user, navigate]);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (isSubmitting) return;
		const validationError = registrationValidator(email, password, firstName);
		if (validationError) {
			toast.error(validationError);
			return;
		}
		setIsSubmitting(true);
		const isGuest = user?.isGuest === true;
		const endpoint = isGuest ? "/auth/guest/convert" : "/auth/register";
		const action = isGuest ? "Link" : "Register";
		const promise = api.post(endpoint, {
			firstName: firstName.trim(),
			lastName: lastName.trim(),
			email: email.trim(),
			password
		});
		toast.promise(promise, {
			loading: isGuest ? "Linking your account..." : "Creating your account...",
			success: (response) => {
				setUser(response.data.user);
				navigate("/dashboard", { replace: true });
				return isGuest ? "Account linked successfully!" : "Account created successfully!";
			},
			error: (error) => {
				console.error(`${action} failed:`, error);
				return isGuest ? "Failed to link your account. Please try again." : "Failed to create your account. Please try again.";
			},
			finally: () => setIsSubmitting(false)
		});
	};
	const registerGuest = async () => {
		if (isSubmitting) return;
		if (user?.isGuest) {
			navigate("/dashboard", { replace: true });
			return;
		}
		setIsSubmitting(true);
		const promise = api.post("/auth/guest");
		toast.promise(promise, {
			loading: "Continuing as guest...",
			success: (response) => {
				setUser(response.data.user);
				navigate("/dashboard", { replace: true });
				return "Guest registration successfull!";
			},
			error: (error) => {
				console.error("Guest registration failed:", error);
				return "Failed to continue as a guest. Please try again.";
			},
			finally: () => setIsSubmitting(false)
		});
	};
	return /* @__PURE__ */ jsxs("main", {
		className: Register_module_default.registerPage,
		children: [/* @__PURE__ */ jsxs("header", {
			className: Register_module_default.navBar,
			children: [/* @__PURE__ */ jsx(Link, {
				to: "/",
				className: Register_module_default.logo,
				children: "QuickShift"
			}), /* @__PURE__ */ jsx(Link, {
				to: "/login",
				className: Register_module_default.loginButton,
				children: "Log in instead"
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: Register_module_default.registerContent,
			children: [/* @__PURE__ */ jsxs("section", {
				className: Register_module_default.intro,
				children: [
					/* @__PURE__ */ jsx("span", {
						className: Register_module_default.eyebrow,
						children: "GET STARTED WITH QUICKSHIFT"
					}),
					/* @__PURE__ */ jsxs("h1", { children: [
						"Make scheduling",
						/* @__PURE__ */ jsx("br", {}),
						/* @__PURE__ */ jsx("span", { children: "simpler." })
					] }),
					/* @__PURE__ */ jsx("p", { children: "Bring your team's shifts, availability and timetables together in one straightforward workspace." })
				]
			}), /* @__PURE__ */ jsxs("section", {
				className: Register_module_default.registerBox,
				children: [
					/* @__PURE__ */ jsx("div", {
						className: Register_module_default.formHeader,
						children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "Create your account" }), /* @__PURE__ */ jsx("p", { children: "Enter your details to get started." })] })
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit,
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: Register_module_default.nameFields,
								children: [/* @__PURE__ */ jsxs("div", {
									className: Register_module_default.formGroup,
									children: [/* @__PURE__ */ jsx("label", {
										htmlFor: "firstName",
										children: "First name"
									}), /* @__PURE__ */ jsx("input", {
										id: "firstName",
										name: "firstName",
										type: "text",
										value: firstName,
										onChange: (e) => setFirstName(e.target.value),
										autoComplete: "given-name",
										placeholder: "Your first name",
										maxLength: 50,
										required: true
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: Register_module_default.formGroup,
									children: [/* @__PURE__ */ jsxs("label", {
										htmlFor: "lastName",
										children: ["Last name ", /* @__PURE__ */ jsx("span", {
											className: Register_module_default.optional,
											children: "Optional"
										})]
									}), /* @__PURE__ */ jsx("input", {
										id: "lastName",
										name: "lastName",
										type: "text",
										value: lastName,
										onChange: (e) => setLastName(e.target.value),
										autoComplete: "family-name",
										placeholder: "Your last name",
										maxLength: 50
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: Register_module_default.formGroup,
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "email",
									children: "Email address"
								}), /* @__PURE__ */ jsx("input", {
									id: "email",
									name: "email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									autoComplete: "email",
									placeholder: "you@example.com",
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: Register_module_default.formGroup,
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "password",
									children: "Password"
								}), /* @__PURE__ */ jsx("input", {
									id: "password",
									name: "password",
									type: "password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									autoComplete: "new-password",
									placeholder: "Create a password",
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "submit",
								className: Register_module_default.submitButton,
								children: ["Create account ", /* @__PURE__ */ jsx("span", { children: " →" })]
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: Register_module_default.divider,
						children: /* @__PURE__ */ jsx("span", { children: "OR" })
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						className: Register_module_default.guestButton,
						onClick: registerGuest,
						children: ["Continue as a guest ", /* @__PURE__ */ jsx("span", { children: " →" })]
					})
				]
			})]
		})]
	});
};
var Register_default = UNSAFE_withComponentProps(Register);
var LoadingPage_module_default = {
	loadingPage: "_loadingPage_tksg2_1",
	loadingCard: "_loadingCard_tksg2_17",
	spinner: "_spinner_tksg2_45",
	spinnerRing: "_spinnerRing_tksg2_53",
	spin: "_spin_tksg2_45",
	loadingTitle: "_loadingTitle_tksg2_71",
	loadingMessage: "_loadingMessage_tksg2_85"
};
// src/pages/LoadingPage/LoadingPage.tsx
var LoadingPage = () => {
	return /* @__PURE__ */ jsx("div", {
		className: LoadingPage_module_default.loadingPage,
		children: /* @__PURE__ */ jsxs("div", {
			className: LoadingPage_module_default.loadingCard,
			children: [
				/* @__PURE__ */ jsx("div", {
					className: LoadingPage_module_default.spinner,
					children: /* @__PURE__ */ jsx("div", { className: LoadingPage_module_default.spinnerRing })
				}),
				/* @__PURE__ */ jsx("h1", {
					className: LoadingPage_module_default.loadingTitle,
					children: "Please wait"
				}),
				/* @__PURE__ */ jsx("p", {
					className: LoadingPage_module_default.loadingMessage,
					children: "Loading..."
				})
			]
		})
	});
};
// src/components/ProtectedRoute.tsx
var ProtectedRoute_exports = /* @__PURE__ */ __exportAll({ default: () => ProtectedRoute_default });
var ProtectedRoute = () => {
	const { user, loading } = useAuth();
	if (loading) return /* @__PURE__ */ jsx(LoadingPage, {});
	if (!user) return /* @__PURE__ */ jsx(Navigate, {
		to: "/register",
		replace: true
	});
	return /* @__PURE__ */ jsx(Outlet, {});
};
var ProtectedRoute_default = UNSAFE_withComponentProps(ProtectedRoute);
var AppLayout_module_default = {
	appLayout: "_appLayout_nxcw3_1",
	navBar: "_navBar_nxcw3_13",
	pageName: "_pageName_nxcw3_47",
	navLinks: "_navLinks_nxcw3_63",
	active: "_active_nxcw3_103",
	accountWrapper: "_accountWrapper_nxcw3_113",
	menuButton: "_menuButton_nxcw3_125",
	dropdown: "_dropdown_nxcw3_141",
	logoutButton: "_logoutButton_nxcw3_213",
	guestButton: "_guestButton_nxcw3_213"
};
var Sidebar_module_default = {
	sidebar: "_sidebar_twmvy_1",
	open: "_open_twmvy_41",
	pullTab: "_pullTab_twmvy_49",
	logo: "_logo_twmvy_119",
	navLinks: "_navLinks_twmvy_141",
	active: "_active_twmvy_207"
};
// src/layouts/Sidebar.tsx
var Sidebar = () => {
	const [open, setOpen] = useState(false);
	return /* @__PURE__ */ jsxs("aside", {
		className: `${Sidebar_module_default.sidebar} ${open && Sidebar_module_default.open}`,
		children: [
			/* @__PURE__ */ jsx(Link, {
				to: "/",
				className: Sidebar_module_default.logo,
				children: "QuickShift"
			}),
			/* @__PURE__ */ jsxs("nav", {
				className: Sidebar_module_default.navLinks,
				children: [
					/* @__PURE__ */ jsx(NavLink, {
						to: "/dashboard",
						onClick: () => setOpen(false),
						children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
							className: isActive ? Sidebar_module_default.active : "",
							children: "Dashboard"
						})
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/timetables",
						onClick: () => setOpen(false),
						children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
							className: isActive ? Sidebar_module_default.active : "",
							children: "Timetables"
						})
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/company",
						onClick: () => setOpen(false),
						children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
							className: isActive ? Sidebar_module_default.active : "",
							children: "Company"
						})
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/availabilities",
						onClick: () => setOpen(false),
						children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
							className: isActive ? Sidebar_module_default.active : "",
							children: "Availabilities"
						})
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: Sidebar_module_default.pullTab,
				onClick: () => setOpen((prev) => !prev),
				children: /* @__PURE__ */ jsx("span", { children: "||" })
			})
		]
	});
};
// src/layouts/AppLayout.tsx
var AppLayout_exports = /* @__PURE__ */ __exportAll({
	default: () => AppLayout_default,
	meta: () => meta
});
var meta = () => {
	return [{
		name: "robots",
		content: "noindex, nofollow"
	}];
};
var AppLayout = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { user, setUser } = useAuth();
	const menuContainerRef = useRef(null);
	const [openMenu, setOpenMenu] = useState(false);
	const pageName = {
		"/dashboard": "Dashboard",
		"/company": "Company",
		"/timetables": "Timetables",
		"/availabilities": "Availabilities",
		"/settings": "Settings"
	}[location.pathname] ?? "QuickShift";
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) setOpenMenu(false);
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);
	const handleLogout = () => {
		const promise = api.post("/auth/logout");
		toast.promise(promise, {
			loading: "Logging out...",
			success: () => {
				setUser(null);
				navigate("/login");
				return "Logged out successfully.";
			},
			error: (error) => {
				console.error("Failed to logout:", error);
				return "Failed to log out. Please try again.";
			}
		});
	};
	return /* @__PURE__ */ jsxs("div", {
		className: AppLayout_module_default.appLayout,
		children: [
			/* @__PURE__ */ jsx(Sidebar, {}),
			/* @__PURE__ */ jsxs("header", {
				className: `${AppLayout_module_default.navBar} no-print`,
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: AppLayout_module_default.pageName,
						onClick: () => navigate("/"),
						children: pageName
					}),
					/* @__PURE__ */ jsxs("nav", {
						className: AppLayout_module_default.navLinks,
						children: [
							/* @__PURE__ */ jsx(NavLink, {
								to: "/dashboard",
								children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
									className: isActive ? AppLayout_module_default.active : "",
									children: "Dashboard"
								})
							}),
							"|",
							/* @__PURE__ */ jsx(NavLink, {
								to: "/timetables",
								children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
									className: isActive ? AppLayout_module_default.active : "",
									children: "Timetables"
								})
							}),
							"|",
							/* @__PURE__ */ jsx(NavLink, {
								to: "/company",
								children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
									className: isActive ? AppLayout_module_default.active : "",
									children: "Company"
								})
							}),
							"|",
							/* @__PURE__ */ jsx(NavLink, {
								to: "/availabilities",
								children: ({ isActive }) => /* @__PURE__ */ jsx("span", {
									className: isActive ? AppLayout_module_default.active : "",
									children: "Availabilities"
								})
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: AppLayout_module_default.accountWrapper,
						ref: menuContainerRef,
						children: user?.isGuest ? /* @__PURE__ */ jsx(Link, {
							to: "/register",
							className: AppLayout_module_default.guestButton,
							children: "Register!"
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: AppLayout_module_default.menuButton,
								"aria-label": `Options for user`,
								"aria-haspopup": "menu",
								"aria-expanded": openMenu,
								onClick: () => setOpenMenu(openMenu ? false : true),
								children: "👤"
							}),
							openMenu && /* @__PURE__ */ jsx("div", {
								className: AppLayout_module_default.dropdown,
								role: "menu",
								children: /* @__PURE__ */ jsx("button", {
									type: "button",
									role: "menuitem",
									onClick: () => {
										navigate("/settings");
										setOpenMenu(false);
									},
									children: "Settings"
								})
							}),
							/* @__PURE__ */ jsx("button", {
								className: AppLayout_module_default.logoutButton,
								onClick: handleLogout,
								children: "Logout"
							})
						] })
					})
				]
			}),
			/* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(Outlet, {}) })
		]
	});
};
var AppLayout_default = UNSAFE_withComponentProps(AppLayout);
var Dashboard_module_default = {
	dashboard: "_dashboard_gufpe_1",
	welcome: "_welcome_gufpe_19",
	guestNotice: "_guestNotice_gufpe_37",
	generalNotice: "_generalNotice_gufpe_39",
	summaryCards: "_summaryCards_gufpe_109",
	todayShifts: "_todayShifts_gufpe_227",
	timetableScroll: "_timetableScroll_gufpe_247",
	timetableCard: "_timetableCard_gufpe_269",
	shiftList: "_shiftList_gufpe_311",
	shift: "_shift_gufpe_311",
	viewTimetable: "_viewTimetable_gufpe_343"
};
var ErrorPage_module_default = {
	errorPage: "_errorPage_1g331_1",
	errorCard: "_errorCard_1g331_17",
	errorIcon: "_errorIcon_1g331_47"
};
// src/pages/ErrorPage/ErrorPage.tsx
var ErrorPage = () => {
	return /* @__PURE__ */ jsx("div", {
		className: ErrorPage_module_default.errorPage,
		children: /* @__PURE__ */ jsxs("div", {
			className: ErrorPage_module_default.errorCard,
			children: [
				/* @__PURE__ */ jsx("div", {
					className: ErrorPage_module_default.errorIcon,
					"aria-hidden": "true",
					children: "!"
				}),
				/* @__PURE__ */ jsx("h1", { children: "Something went wrong" }),
				/* @__PURE__ */ jsx("p", { children: "We couldn't load your data. Please check your connection and refresh the page to try again" })
			]
		})
	});
};
// src/pages/Dashboard/Dashboard.tsx
var Dashboard_exports = /* @__PURE__ */ __exportAll({ default: () => Dashboard_default });
var Dashboard = () => {
	const { user } = useAuth();
	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const currentDate = /* @__PURE__ */ new Date();
	const [shiftsByTimetable, setShiftsByTimetable] = useState({});
	useEffect(() => {
		const getDashboardData = async () => {
			try {
				if (!user?.companyId) return;
				const todayShifts = (await api.get("/timetables/shifts/today")).data.todayShifts;
				setShiftsByTimetable(todayShifts.reduce((groups, shift) => {
					const timetableId = shift.timetableId;
					if (!groups[timetableId]) groups[timetableId] = {
						name: shift.timetable.name,
						shifts: []
					};
					groups[timetableId].shifts.push(shift);
					return groups;
				}, {}));
			} catch (error) {
				console.error("Failed to fetch dashboard data:", error);
				setIsError(true);
			} finally {
				setLoading(false);
			}
		};
		getDashboardData();
	}, [user]);
	if (loading) return /* @__PURE__ */ jsx(LoadingPage, {});
	if (isError) return /* @__PURE__ */ jsx(ErrorPage, {});
	return /* @__PURE__ */ jsxs("div", {
		className: Dashboard_module_default.dashboard,
		children: [
			/* @__PURE__ */ jsxs("section", {
				className: Dashboard_module_default.welcome,
				children: [user?.isGuest && /* @__PURE__ */ jsxs("div", {
					className: Dashboard_module_default.guestNotice,
					children: [/* @__PURE__ */ jsx("h2", { children: "Notice!" }), /* @__PURE__ */ jsx("p", { children: "As a guest user your data is not saved. Please register to keep your data." })]
				}), /* @__PURE__ */ jsxs("div", {
					className: Dashboard_module_default.generalNotice,
					children: [/* @__PURE__ */ jsx("h2", { children: "Beta version" }), /* @__PURE__ */ jsxs("p", { children: ["Please note that this is a beta version and may contain bugs. Any feedback you may have would be appreciated. You can reach me at ", /* @__PURE__ */ jsx("a", {
						href: "mailto:quickshiftsupport@gmail.com",
						children: "quickshiftsupport@gmail.com"
					})] })]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: Dashboard_module_default.summaryCards,
				children: [
					/* @__PURE__ */ jsxs("article", {
						className: Dashboard_module_default.companyCard,
						children: [
							/* @__PURE__ */ jsxs("h2", { children: ["Company ", !user?.companyId && /* @__PURE__ */ jsx("span", { children: " - Start here!" })] }),
							/* @__PURE__ */ jsx("p", { children: "Manage company and employees" }),
							/* @__PURE__ */ jsx(Link, {
								to: "/company",
								children: "See all"
							})
						]
					}),
					/* @__PURE__ */ jsxs("article", {
						className: Dashboard_module_default.availableCard,
						children: [
							/* @__PURE__ */ jsx("h2", { children: "Availabilities" }),
							/* @__PURE__ */ jsx("p", { children: "Set individual employee availabilities" }),
							/* @__PURE__ */ jsx(Link, {
								to: "/availabilities",
								children: "See all"
							})
						]
					}),
					/* @__PURE__ */ jsxs("article", {
						className: Dashboard_module_default.timetablesCard,
						children: [
							/* @__PURE__ */ jsx("h2", { children: "Timetables" }),
							/* @__PURE__ */ jsx("p", { children: "Manage weekly rotas and shifts" }),
							/* @__PURE__ */ jsx(Link, {
								to: "/timetables",
								children: "See all"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: Dashboard_module_default.todayShifts,
				children: [/* @__PURE__ */ jsxs("h2", { children: [
					"Today's shifts (",
					currentDate.toLocaleDateString(),
					")"
				] }), Object.keys(shiftsByTimetable).length === 0 ? /* @__PURE__ */ jsx("div", {
					className: Dashboard_module_default.emptyState,
					children: /* @__PURE__ */ jsx("p", { children: "No shifts today" })
				}) : /* @__PURE__ */ jsx("div", {
					className: Dashboard_module_default.timetableScroll,
					children: Object.entries(shiftsByTimetable).map(([tId, t]) => /* @__PURE__ */ jsxs("div", {
						className: Dashboard_module_default.timetableCard,
						children: [
							/* @__PURE__ */ jsx("h3", { children: t.name }),
							/* @__PURE__ */ jsx("div", {
								className: Dashboard_module_default.shiftList,
								children: t.shifts.map((s) => /* @__PURE__ */ jsxs("div", {
									className: Dashboard_module_default.shift,
									children: [/* @__PURE__ */ jsxs("span", { children: [
										s.startTime,
										" - ",
										s.endTime
									] }), /* @__PURE__ */ jsxs("span", { children: [
										s.employee.firstName,
										" ",
										s.employee.lastName
									] })]
								}, s.id))
							}),
							/* @__PURE__ */ jsx(Link, {
								to: `../timetables/${tId}`,
								className: Dashboard_module_default.viewTimetable,
								children: "Go to timetable →"
							})
						]
					}, tId))
				})]
			})
		]
	});
};
var Dashboard_default = UNSAFE_withComponentProps(Dashboard);
var Timetables_module_default = {
	timetablePage: "_timetablePage_takwy_1",
	header: "_header_takwy_13",
	createButton: "_createButton_takwy_59",
	createForm: "_createForm_takwy_117",
	formGroup: "_formGroup_takwy_143",
	timetableGrid: "_timetableGrid_takwy_203",
	timetableEmptyState: "_timetableEmptyState_takwy_217"
};
var TimetableCard_module_default = {
	timetableCard: "_timetableCard_1ue9j_1",
	timetableName: "_timetableName_1ue9j_47",
	viewTimetable: "_viewTimetable_1ue9j_95",
	footer: "_footer_1ue9j_155",
	menuWrapper: "_menuWrapper_1ue9j_193",
	menuButton: "_menuButton_1ue9j_203",
	dropdown: "_dropdown_1ue9j_247"
};
// src/pages/Timetables/components/TimetableCard.tsx
var TimetableCard = ({ t, setTimetables, deleteTimetable, duplicateTimetable, renameTimetable }) => {
	const [openMenu, setOpenMenu] = useState(false);
	const menuContainerRef = useRef(null);
	const previousValue = useRef("");
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) setOpenMenu(false);
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);
	const handleDuplicate = () => {
		const weekCommencing = window.prompt("What date should this timetable be made for? (YYYY-MM-DD)");
		if (weekCommencing === null) {
			setOpenMenu(false);
			return;
		}
		duplicateTimetable(t.id, weekCommencing.trim());
		setOpenMenu(false);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: TimetableCard_module_default.timetableCard,
		ref: menuContainerRef,
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "text",
				className: TimetableCard_module_default.timetableName,
				value: t.name,
				onChange: (e) => setTimetables((prev) => prev.map((timetable) => timetable.id === t.id ? {
					...timetable,
					name: e.target.value
				} : timetable)),
				onFocus: (e) => previousValue.current = e.target.value,
				onBlur: (e) => renameTimetable(t.id, e.target.value, previousValue.current),
				maxLength: 100,
				required: true
			}),
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", { children: ["Week commencing: ", new Date(t.weekCommencing).toLocaleDateString()] }), /* @__PURE__ */ jsxs("p", { children: ["Created at: ", new Date(t.createdAt).toLocaleDateString()] })] }),
			/* @__PURE__ */ jsxs("div", {
				className: TimetableCard_module_default.footer,
				children: [/* @__PURE__ */ jsx(Link, {
					to: `/timetables/${t.id}`,
					className: TimetableCard_module_default.viewTimetable,
					children: "Open timetable"
				}), /* @__PURE__ */ jsxs("div", {
					className: TimetableCard_module_default.menuWrapper,
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: TimetableCard_module_default.menuButton,
						"aria-label": `Options for ${t.name}`,
						"aria-haspopup": "menu",
						"aria-expanded": openMenu,
						onClick: () => setOpenMenu(openMenu ? false : true),
						children: "⋮"
					}), openMenu && /* @__PURE__ */ jsxs("div", {
						className: TimetableCard_module_default.dropdown,
						role: "menu",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							role: "menuitem",
							onClick: () => {
								handleDuplicate();
								setOpenMenu(false);
							},
							children: "Duplicate"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							role: "menuitem",
							onClick: () => {
								deleteTimetable(t.id);
								setOpenMenu(false);
							},
							children: "Delete"
						})]
					})]
				})]
			})
		]
	}, t.id);
};
var CreateCompanyPage_module_default = {
	companyPage: "_companyPage_k8pyl_1",
	setupCard: "_setupCard_k8pyl_29",
	headingIcon: "_headingIcon_k8pyl_57",
	eyebrow: "_eyebrow_k8pyl_103",
	pageDescription: "_pageDescription_k8pyl_131",
	companyForm: "_companyForm_k8pyl_147",
	primaryButton: "_primaryButton_k8pyl_231"
};
// src/pages/CreateCompanyPage/CreateCompany.tsx
var CreateCompanyPage = () => {
	const [companyName, setCompanyName] = useState("");
	const createCompany = async (e) => {
		e.preventDefault();
		const promise = api.post("/companies", { name: companyName });
		toast.promise(promise, {
			loading: "Creating company...",
			success: () => {
				setCompanyName("");
				window.location.reload();
				return "Company created successfully!";
			},
			error: (error) => {
				console.error("Failed to create company:", error);
				return "Failed to create company. Please try again.";
			}
		});
	};
	return /* @__PURE__ */ jsx("main", {
		className: CreateCompanyPage_module_default.companyPage,
		children: /* @__PURE__ */ jsxs("section", {
			className: CreateCompanyPage_module_default.setupCard,
			children: [
				/* @__PURE__ */ jsx("div", {
					className: CreateCompanyPage_module_default.headingIcon,
					"aria-hidden": "true",
					children: /* @__PURE__ */ jsx("svg", {
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", { d: "M3.5 20.5h17M5.5 20.5V6.8l6.5-3.3 6.5 3.3v13.7M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 20.5v-4h4v4" })
					})
				}),
				/* @__PURE__ */ jsx("p", {
					className: CreateCompanyPage_module_default.eyebrow,
					children: "GETTING STARTED"
				}),
				/* @__PURE__ */ jsx("h1", { children: "Create your company" }),
				/* @__PURE__ */ jsx("p", {
					className: CreateCompanyPage_module_default.pageDescription,
					children: "Set up your company to start organising your team."
				}),
				/* @__PURE__ */ jsxs("form", {
					className: CreateCompanyPage_module_default.companyForm,
					onSubmit: createCompany,
					children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "companyName",
							children: "Company name"
						}),
						/* @__PURE__ */ jsx("input", {
							id: "companyName",
							name: "companyName",
							type: "text",
							placeholder: "e.g. The Corner Café",
							value: companyName,
							onChange: (e) => setCompanyName(e.target.value),
							required: true,
							maxLength: 100
						}),
						/* @__PURE__ */ jsxs("button", {
							className: CreateCompanyPage_module_default.primaryButton,
							type: "submit",
							children: ["Create company", /* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								children: "→"
							})]
						})
					]
				})
			]
		})
	});
};
// src/pages/Timetables/Timetables.tsx
var Timetables_exports = /* @__PURE__ */ __exportAll({ default: () => Timetables_default });
var Timetables = () => {
	const { user } = useAuth();
	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const [timetables, setTimetables] = useState([]);
	const [name, setName] = useState("");
	const [weekDate, setWeekDate] = useState((/* @__PURE__ */ new Date()).toISOString().substring(0, 10));
	useEffect(() => {
		const fetchTimetables = async () => {
			try {
				if (!user?.companyId) return;
				const response = await api.get("/timetables");
				setTimetables(response.data.timetables);
			} catch (error) {
				console.error("Failed to fetch timetables: ", error);
				setIsError(true);
			} finally {
				setLoading(false);
			}
		};
		fetchTimetables();
	}, []);
	const createTimetable = async (e) => {
		e.preventDefault();
		if (!name.trim() || !weekDate) return;
		const promise = api.post("/timetables", {
			name: name.trim(),
			weekCommencing: weekDate
		});
		toast.promise(promise, {
			loading: "Creating timetable...",
			success: (response) => {
				setTimetables((prev) => [...prev, response.data.timetable]);
				setName("");
				setWeekDate("");
				return "Timetable created successfully!";
			},
			error: (error) => {
				console.error("Failed to create timetable:", error);
				return "Failed to create timetable. Please try again.";
			}
		});
	};
	const duplicateTimetable = async (tId, weekCommencing) => {
		const promise = api.post(`/timetables/${tId}`, { weekCommencing });
		toast.promise(promise, {
			loading: "Duplicating timetable...",
			success: (response) => {
				setTimetables((prev) => [...prev, response.data.timetable]);
				return "Duplicated timetable successfully!";
			},
			error: (error) => {
				console.error("Failed to duplicate timetable:", error);
				return "Failed to duplicate timetable. Please try again.";
			}
		});
	};
	const deleteTimetable = async (tId) => {
		if (!window.confirm(`Delete this timetable? This action is irreversible`)) return;
		const promise = api.delete(`/timetables/${tId}`);
		toast.promise(promise, {
			loading: "Deleting timetable...",
			success: () => {
				setTimetables((prev) => prev.filter((t) => t.id !== tId));
				return "Timetable deleted successfully.";
			},
			error: (error) => {
				console.error("Failed to create timetable:", error);
				return "Failed to create timetable. Please try again.";
			}
		});
	};
	const renameTimetable = async (tId, name, previousValue) => {
		const promise = api.patch(`/timetables/${tId}`, {
			field: "name",
			value: name
		});
		toast.promise(promise, {
			loading: "Renaming timetable...",
			success: () => {
				setTimetables((prev) => prev.map((t) => t.id === tId ? {
					...t,
					name
				} : t));
				return "Timetable renamed successfully!";
			},
			error: (error) => {
				console.error("Failed to update timetable:", error);
				setTimetables((prev) => prev.map((t) => t.id === tId ? {
					...t,
					name: previousValue
				} : t));
				return "Failed to update timetable. Please try again.";
			}
		});
	};
	if (loading) return /* @__PURE__ */ jsx(LoadingPage, {});
	if (isError) return /* @__PURE__ */ jsx(ErrorPage, {});
	if (!user?.companyId) return /* @__PURE__ */ jsx(CreateCompanyPage, {});
	return /* @__PURE__ */ jsxs("div", {
		className: Timetables_module_default.timetablePage,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: Timetables_module_default.header,
				children: [/* @__PURE__ */ jsx("h1", { children: "Timetables" }), /* @__PURE__ */ jsx("p", { children: "Create and manage your weekly timetables." })]
			}),
			/* @__PURE__ */ jsxs("form", {
				className: Timetables_module_default.createForm,
				onSubmit: createTimetable,
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: Timetables_module_default.formGroup,
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "timetableName",
							children: "Name"
						}), /* @__PURE__ */ jsx("input", {
							id: "timetableName",
							type: "text",
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "e.g. Weekly kitchen staff rota",
							maxLength: 100,
							required: true
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: Timetables_module_default.formGroup,
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "weekDate",
							children: "Week"
						}), /* @__PURE__ */ jsx("input", {
							id: "weekDate",
							type: "date",
							value: weekDate,
							onChange: (e) => setWeekDate(e.target.value),
							required: true
						})]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						className: Timetables_module_default.createButton,
						children: "Create timetable"
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: Timetables_module_default.timetableGrid,
				children: timetables.length === 0 ? /* @__PURE__ */ jsxs("div", {
					className: Timetables_module_default.timetableEmptyState,
					children: [/* @__PURE__ */ jsx("h2", { children: "No timetables yet" }), /* @__PURE__ */ jsx("p", { children: "Create your first timetable to get started." })]
				}) : timetables.map((t) => /* @__PURE__ */ jsx(TimetableCard, {
					t,
					setTimetables,
					deleteTimetable,
					duplicateTimetable,
					renameTimetable
				}, t.id))
			})
		]
	});
};
var Timetables_default = UNSAFE_withComponentProps(Timetables);
var ManageTimetable_module_default = {
	manageTimetable: "_manageTimetable_ea3s6_1",
	header: "_header_ea3s6_17",
	timetableContainer: "_timetableContainer_ea3s6_73",
	timetable: "_timetable_ea3s6_73",
	selectedCell: "_selectedCell_ea3s6_113",
	corner: "_corner_ea3s6_125",
	dayHeader: "_dayHeader_ea3s6_127",
	employeeCell: "_employeeCell_ea3s6_195",
	emptyCell: "_emptyCell_ea3s6_231",
	shiftCell: "_shiftCell_ea3s6_279",
	shiftYellow: "_shiftYellow_ea3s6_309",
	shiftBlue: "_shiftBlue_ea3s6_311",
	shiftGreen: "_shiftGreen_ea3s6_313",
	startTime: "_startTime_ea3s6_325",
	endTime: "_endTime_ea3s6_327",
	deleteShift: "_deleteShift_ea3s6_399"
};
var UnavailabilityPanel_module_default = {
	chartContainer: "_chartContainer_1wjiz_1",
	unavailabilitiesChart: "_unavailabilitiesChart_1wjiz_19",
	corner: "_corner_1wjiz_41",
	timesHeader: "_timesHeader_1wjiz_83",
	smallTime: "_smallTime_1wjiz_107",
	rowHeader: "_rowHeader_1wjiz_123",
	unavailabilityCell: "_unavailabilityCell_1wjiz_167",
	unavailabilityBar: "_unavailabilityBar_1wjiz_209",
	shiftBar: "_shiftBar_1wjiz_211"
};
// src/pages/Timetables/components/UnavailabilityPanel.tsx
var UnavailabilityPanel = (props) => {
	const { selectedCell, employees, unavailabilities, shifts } = props;
	const times = [
		"01",
		"02",
		"03",
		"04",
		"05",
		"06",
		"07",
		"08",
		"09",
		"10",
		"11",
		"12",
		"13",
		"14",
		"15",
		"16",
		"17",
		"18",
		"19",
		"20",
		"21",
		"22",
		"23"
	];
	const daysOfWeek = [
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
		"Sunday"
	];
	switch (selectedCell?.name) {
		case "day-cell": return /* @__PURE__ */ jsx("div", {
			className: `${UnavailabilityPanel_module_default.chartContainer} no-print`,
			children: /* @__PURE__ */ jsxs("div", {
				className: UnavailabilityPanel_module_default.unavailabilitiesChart,
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: UnavailabilityPanel_module_default.corner,
						children: [selectedCell.day, "'s Availability"]
					}),
					/* @__PURE__ */ jsx("div", {
						className: UnavailabilityPanel_module_default.timesHeader,
						children: times.map((t) => /* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.smallTime,
							children: t
						}, t))
					}),
					employees.map((employee) => /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsxs("div", {
						className: UnavailabilityPanel_module_default.rowHeader,
						children: [
							employee.firstName,
							" ",
							employee.lastName
						]
					}), /* @__PURE__ */ jsx("div", {
						className: UnavailabilityPanel_module_default.unavailabilityCell,
						children: unavailabilities.filter((a) => a.employeeId === employee.id && a.day === selectedCell.day.toUpperCase()).map((a) => /* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.unavailabilityBar,
							title: `${a.startTime}-${a.endTime}`,
							style: {
								left: `${timeToMinutes(a.startTime) / 1440 * 100}%`,
								width: `${(timeToMinutes(a.endTime) - timeToMinutes(a.startTime)) / 1440 * 100}%`
							}
						}, a.id))
					})] }, employee.id))
				]
			})
		});
		case "employee-cell": return /* @__PURE__ */ jsx("div", {
			className: `${UnavailabilityPanel_module_default.chartContainer} no-print`,
			children: /* @__PURE__ */ jsxs("div", {
				className: UnavailabilityPanel_module_default.unavailabilitiesChart,
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: UnavailabilityPanel_module_default.corner,
						children: [selectedCell.eName, "'s Availability"]
					}),
					/* @__PURE__ */ jsx("div", {
						className: UnavailabilityPanel_module_default.timesHeader,
						children: times.map((t) => /* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.smallTime,
							children: t
						}, t))
					}),
					daysOfWeek.map((d) => /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsx("div", {
						className: UnavailabilityPanel_module_default.rowHeader,
						children: d
					}), /* @__PURE__ */ jsx("div", {
						className: UnavailabilityPanel_module_default.unavailabilityCell,
						children: unavailabilities.filter((a) => a.employeeId === selectedCell.employeeId && a.day === d.toUpperCase()).map((a) => /* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.unavailabilityBar,
							style: {
								left: `${timeToMinutes(a.startTime) / 1440 * 100}%`,
								width: `${(timeToMinutes(a.endTime) - timeToMinutes(a.startTime)) / 1440 * 100}%`
							}
						}, a.id))
					})] }, d))
				]
			})
		});
		case "shift-cell":
			const shift = shifts.find((s) => s.employeeId === selectedCell.employeeId && s.day === selectedCell.day.toUpperCase());
			const shiftStart = shift ? timeToMinutes(shift.startTime) : 0;
			let shiftWidth = ((shift ? timeToMinutes(shift.endTime) : 0) - shiftStart) / 1440 * 100;
			if (shiftWidth < 0) shiftWidth = 100 - shiftStart / 1440 * 100;
			return /* @__PURE__ */ jsx("div", {
				className: `${UnavailabilityPanel_module_default.chartContainer} no-print`,
				children: /* @__PURE__ */ jsxs("div", {
					className: UnavailabilityPanel_module_default.unavailabilitiesChart,
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: UnavailabilityPanel_module_default.corner,
							children: [
								selectedCell.eName,
								"'s ",
								selectedCell.day,
								" Availability"
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.timesHeader,
							children: times.map((t) => /* @__PURE__ */ jsx("div", {
								className: UnavailabilityPanel_module_default.smallTime,
								children: t
							}, t))
						}),
						/* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.rowHeader,
							children: "Availability"
						}),
						/* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.unavailabilityCell,
							children: unavailabilities.filter((a) => a.employeeId === selectedCell.employeeId && a.day === selectedCell.day.toUpperCase()).map((a) => /* @__PURE__ */ jsx("div", {
								className: UnavailabilityPanel_module_default.unavailabilityBar,
								style: {
									left: `${timeToMinutes(a.startTime) / 1440 * 100}%`,
									width: `${(timeToMinutes(a.endTime) - timeToMinutes(a.startTime)) / 1440 * 100}%`
								}
							}, a.id))
						}),
						/* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.rowHeader,
							children: "Shift"
						}),
						/* @__PURE__ */ jsx("div", {
							className: UnavailabilityPanel_module_default.unavailabilityCell,
							children: /* @__PURE__ */ jsx("div", {
								className: UnavailabilityPanel_module_default.shiftBar,
								style: {
									left: `${shiftStart / 1440 * 100}%`,
									width: `${shiftWidth}%`
								}
							})
						})
					]
				})
			});
		default: return /* @__PURE__ */ jsx("div", {
			className: `${UnavailabilityPanel_module_default.emptyState} no-print`,
			children: "Select a cell for more availability information"
		});
	}
};
// src/pages/Timetables/ManageTimetable.tsx
var ManageTimetable_exports = /* @__PURE__ */ __exportAll({ default: () => ManageTimetable_default });
var ManageTimetable = () => {
	const { timetableId } = useParams();
	const daysOfWeek = [
		"MONDAY",
		"TUESDAY",
		"WEDNESDAY",
		"THURSDAY",
		"FRIDAY",
		"SATURDAY",
		"SUNDAY"
	];
	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const [timetable, setTimetable] = useState(null);
	const [weekCommencing, setWeekCommencing] = useState(/* @__PURE__ */ new Date());
	const [shifts, setShifts] = useState([]);
	const [employees, setEmployees] = useState([]);
	const [unavailabilities, setUnavailabilities] = useState([]);
	const [selectedCell, setSelectedCell] = useState(null);
	const isSelected = (cell) => {
		if (!selectedCell) return false;
		if (selectedCell.name === "day-cell" && cell.name === "day-cell") return selectedCell.day === cell.day;
		if (selectedCell.name === "employee-cell" && cell.name === "employee-cell") return selectedCell.employeeId === cell.employeeId;
		if (selectedCell.name === "shift-cell" && cell.name === "shift-cell") return selectedCell.employeeId === cell.employeeId && selectedCell.day === cell.day;
		return false;
	};
	const previousValue = useRef("");
	useEffect(() => {
		const getTimetableData = async () => {
			try {
				const [timetableResponse, shiftsResponse, employeesResponse, unavailabilitiesResponse] = await Promise.all([
					api.get(`/timetables/${timetableId}`),
					api.get(`/timetables/${timetableId}/shifts`),
					api.get("/employees"),
					api.get("/companies/availabilities")
				]);
				setTimetable(timetableResponse.data.timetable);
				setWeekCommencing(new Date(timetableResponse.data.timetable.weekCommencing));
				setShifts(shiftsResponse.data.shifts);
				setEmployees(employeesResponse.data.employees);
				setUnavailabilities(unavailabilitiesResponse.data.unavailabilities);
			} catch (error) {
				console.error("Failed to fetch timetable data:", error);
				setIsError(true);
			} finally {
				setLoading(false);
			}
		};
		getTimetableData();
	}, [timetableId]);
	const updateShift = async (shiftId, employeeId, day, field, value) => {
		const date = dateToDay(day, weekCommencing);
		try {
			api.patch(`/timetables/${timetableId}/shifts/${shiftId}`, {
				date,
				employeeId,
				field,
				value
			});
		} catch (error) {
			console.error("Failed to update shift:", error);
			toast.error("Failed to update shift. Please try again.");
			setShifts((prev) => prev.map((s) => s.id === shiftId ? {
				...s,
				[field]: previousValue.current
			} : s));
		}
	};
	const createShift = async (employeeId, day) => {
		const date = dateToDay(day, weekCommencing);
		const promise = api.post(`/timetables/${timetableId}/shifts`, {
			employeeId,
			day,
			date
		});
		toast.promise(promise, {
			loading: "Creating shift...",
			success: (response) => {
				setShifts((prev) => [...prev, response.data.shift]);
				return "Shift created successfully!";
			},
			error: (error) => {
				console.error("Failed to create shift:", error);
				return "Failed to create shift. Please try again.";
			}
		});
	};
	const deleteShift = async (shiftId, e) => {
		e.stopPropagation();
		const promise = api.delete(`/timetables/${timetableId}/shifts/${shiftId}`);
		toast.promise(promise, {
			loading: "Deleting shift...",
			success: () => {
				setShifts((prev) => prev.filter((s) => s.id !== shiftId));
				return "Shift deleted successfully.";
			},
			error: (error) => {
				console.error("Failed to remove shift:", error);
				return "Failed to delete shift. Please try again.";
			}
		});
	};
	if (loading) return /* @__PURE__ */ jsx(LoadingPage, {});
	if (isError) return /* @__PURE__ */ jsx(ErrorPage, {});
	if (employees.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: ManageTimetable_module_default.noEmployees,
		children: [
			"You have no employees yet. Please ",
			/* @__PURE__ */ jsx(Link, {
				to: "../company",
				children: "add employees"
			}),
			" to your company first."
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: ManageTimetable_module_default.manageTimetable,
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: ManageTimetable_module_default.header,
				children: [/* @__PURE__ */ jsx("h1", { children: timetable?.name }), /* @__PURE__ */ jsx("button", {
					className: ManageTimetable_module_default.saveButton,
					onClick: () => window.print(),
					children: /* @__PURE__ */ jsx("svg", {
						width: "20px",
						height: "20px",
						viewBox: "0 0 24 24",
						fill: "none",
						xmlns: "http://www.w3.org/2000/svg",
						children: /* @__PURE__ */ jsx("path", {
							d: "M17 17H17.01M17.4 14H18C18.9319 14 19.3978 14 19.7654 14.1522C20.2554 14.3552 20.6448 14.7446 20.8478 15.2346C21 15.6022 21 16.0681 21 17C21 17.9319 21 18.3978 20.8478 18.7654C20.6448 19.2554 20.2554 19.6448 19.7654 19.8478C19.3978 20 18.9319 20 18 20H6C5.06812 20 4.60218 20 4.23463 19.8478C3.74458 19.6448 3.35523 19.2554 3.15224 18.7654C3 18.3978 3 17.9319 3 17C3 16.0681 3 15.6022 3.15224 15.2346C3.35523 14.7446 3.74458 14.3552 4.23463 14.1522C4.60218 14 5.06812 14 6 14H6.6M12 15V4M12 15L9 12M12 15L15 12",
							stroke: "#000000",
							strokeWidth: "2",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})
					})
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: ManageTimetable_module_default.timetableContainer,
				children: /* @__PURE__ */ jsxs("div", {
					className: ManageTimetable_module_default.timetable,
					children: [
						/* @__PURE__ */ jsx("div", {
							className: ManageTimetable_module_default.corner,
							onClick: () => setSelectedCell(null)
						}),
						daysOfWeek.map((day) => /* @__PURE__ */ jsxs("div", {
							className: `${ManageTimetable_module_default.dayHeader} ${isSelected({
								name: "day-cell",
								day
							}) && ManageTimetable_module_default.selectedCell}`,
							onClick: () => setSelectedCell({
								name: "day-cell",
								day
							}),
							children: [/* @__PURE__ */ jsx("span", { children: day.substring(0, 3) }), /* @__PURE__ */ jsx("span", { children: dateToDay(day, weekCommencing).getDate() })]
						}, day)),
						employees.map((employee) => /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsxs("div", {
							className: `${ManageTimetable_module_default.employeeCell} ${isSelected({
								name: "employee-cell",
								employeeId: employee.id,
								eName: employee.firstName
							}) && ManageTimetable_module_default.selectedCell}`,
							onClick: () => setSelectedCell({
								name: "employee-cell",
								employeeId: employee.id,
								eName: employee.firstName
							}),
							children: [
								employee.firstName,
								" ",
								employee.lastName
							]
						}), daysOfWeek.map((day) => {
							const shift = shifts.find((shift) => shift.employeeId === employee.id && shift.day === day.toUpperCase());
							if (!shift) return /* @__PURE__ */ jsx("button", {
								className: ManageTimetable_module_default.emptyCell,
								onClick: () => createShift(employee.id, day.toUpperCase()),
								children: "+"
							}, `${employee.id}-${day}`);
							const color = getShiftColour(shift);
							if (shift) return /* @__PURE__ */ jsxs("div", {
								className: `${ManageTimetable_module_default.shiftCell} ${ManageTimetable_module_default[color]} ${isSelected({
									name: "shift-cell",
									employeeId: employee.id,
									eName: employee.firstName,
									day
								}) && ManageTimetable_module_default.selectedCell}`,
								onClick: () => setSelectedCell({
									name: "shift-cell",
									employeeId: employee.id,
									eName: employee.firstName,
									day
								}),
								children: [
									/* @__PURE__ */ jsx(TimePicker, {
										className: ManageTimetable_module_default.startTime,
										value: shift.startTime,
										onFocus: () => previousValue.current = shift.startTime,
										onChange: (value) => setShifts((prev) => prev.map((s) => s.id === shift.id ? {
											...s,
											startTime: value ?? ""
										} : s)),
										onBlur: () => updateShift(shift.id, employee.id, day, "startTime", shift.startTime),
										disableClock: true,
										clearIcon: null,
										format: "HH:mm"
									}),
									/* @__PURE__ */ jsx(TimePicker, {
										className: ManageTimetable_module_default.endTime,
										value: shift.endTime,
										onFocus: () => previousValue.current = shift.endTime,
										onChange: (value) => setShifts((prev) => prev.map((s) => s.id === shift.id ? {
											...s,
											endTime: value ?? ""
										} : s)),
										onBlur: () => updateShift(shift.id, employee.id, day, "endTime", shift.endTime),
										disableClock: true,
										clearIcon: null,
										format: "HH:mm"
									}),
									/* @__PURE__ */ jsx("button", {
										className: ManageTimetable_module_default.deleteShift,
										onClick: (e) => deleteShift(shift.id, e),
										children: "X"
									})
								]
							}, `${employee.id}-${day}`);
						})] }, employee.id))
					]
				})
			}),
			/* @__PURE__ */ jsx(UnavailabilityPanel, {
				selectedCell,
				employees,
				shifts,
				unavailabilities
			})
		]
	});
};
var ManageTimetable_default = UNSAFE_withComponentProps(ManageTimetable);
var Company_module_default = {
	companyPage: "_companyPage_1lk1l_1",
	pageHeader: "_pageHeader_1lk1l_27",
	eyebrow: "_eyebrow_1lk1l_45",
	pageDescription: "_pageDescription_1lk1l_73",
	companyBadge: "_companyBadge_1lk1l_89",
	emptyIcon: "_emptyIcon_1lk1l_115",
	addIcon: "_addIcon_1lk1l_117",
	contentCard: "_contentCard_1lk1l_137",
	addEmployeeCard: "_addEmployeeCard_1lk1l_139",
	sectionHeader: "_sectionHeader_1lk1l_165",
	addEmployeeIntro: "_addEmployeeIntro_1lk1l_185",
	employeeCount: "_employeeCount_1lk1l_215",
	employeeList: "_employeeList_1lk1l_235",
	employeeRow: "_employeeRow_1lk1l_245",
	employeeName: "_employeeName_1lk1l_311",
	rowActions: "_rowActions_1lk1l_329",
	iconButton: "_iconButton_1lk1l_343",
	deleteButton: "_deleteButton_1lk1l_403",
	textButton: "_textButton_1lk1l_417",
	saveButton: "_saveButton_1lk1l_419",
	primaryButton: "_primaryButton_1lk1l_421",
	editFields: "_editFields_1lk1l_431",
	formField: "_formField_1lk1l_447",
	emptyEmployees: "_emptyEmployees_1lk1l_561",
	employeeForm: "_employeeForm_1lk1l_679",
	avatar: "_avatar_1lk1l_269"
};
// src/pages/Company/Company.tsx
var Company_exports = /* @__PURE__ */ __exportAll({ default: () => Company_default });
var Company = () => {
	const { user } = useAuth();
	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const [company, setCompany] = useState(null);
	const [employees, setEmployees] = useState([]);
	const [employeeFirstName, setEmployeeFirstName] = useState("");
	const [employeeLastName, setEmployeeLastName] = useState("");
	const [editingEmployeeId, setEditingEmployeeId] = useState(null);
	const [editFirstName, setEditFirstName] = useState("");
	const [editLastName, setEditLastName] = useState("");
	const [savingEmployee, setSavingEmployee] = useState(false);
	const [creatingEmployee, setCreatingEmployee] = useState(false);
	useEffect(() => {
		let isMounted = true;
		const getCompanyData = async () => {
			try {
				if (!user?.companyId) {
					if (isMounted) setCompany(null);
					return;
				}
				const [companyResponse, employeeResponse] = await Promise.all([api.get("/companies"), api.get("/employees")]);
				if (!isMounted) return;
				setCompany(companyResponse.data.company);
				setEmployees(employeeResponse.data.employees);
			} catch (error) {
				console.error("Failed to fetch company data:", error);
				if (isMounted) setIsError(true);
			} finally {
				if (isMounted) setLoading(false);
			}
		};
		getCompanyData();
		return () => {
			isMounted = false;
		};
	}, [user?.companyId]);
	const createEmployee = async (e) => {
		e.preventDefault();
		if (!employeeFirstName.trim()) {
			toast.error("Please enter an employee's first name.");
			return;
		}
		setCreatingEmployee(true);
		const promise = api.post("/employees", {
			firstName: employeeFirstName.trim(),
			lastName: employeeLastName.trim() || void 0
		});
		toast.promise(promise, {
			loading: "Creating employee...",
			success: (response) => {
				setEmployees((previous) => [...previous, response.data.employee]);
				setEmployeeFirstName("");
				setEmployeeLastName("");
				return "Employee added successfully!";
			},
			error: (error) => {
				console.error("Failed to create employee:", error);
				return "Failed to add employee. Please try again.";
			},
			finally: () => setCreatingEmployee(false)
		});
	};
	const startEditing = (employee) => {
		setEditingEmployeeId(employee.id);
		setEditFirstName(employee.firstName);
		setEditLastName(employee.lastName ?? "");
	};
	const cancelEditing = () => {
		setEditingEmployeeId(null);
		setEditFirstName("");
		setEditLastName("");
	};
	const saveEmployee = async (employee) => {
		const firstName = editFirstName.trim();
		const lastName = editLastName.trim();
		if (!firstName) {
			toast.error("First name cannot be empty.");
			return;
		}
		const updates = [];
		if (firstName !== employee.firstName) updates.push(api.patch(`/employees/${employee.id}`, {
			employeeId: employee.id,
			field: "firstName",
			value: firstName
		}));
		if (lastName !== (employee.lastName ?? "")) updates.push(api.patch(`/employees/${employee.id}`, {
			employeeId: employee.id,
			field: "lastName",
			value: lastName
		}));
		if (updates.length === 0) {
			cancelEditing();
			return;
		}
		setSavingEmployee(true);
		try {
			await Promise.all(updates);
			setEmployees((prev) => prev.map((e) => e.id === employee.id ? {
				...e,
				firstName,
				lastName: lastName ?? null
			} : e));
			cancelEditing();
			toast.success("Employee updated successfully.");
		} catch (error) {
			console.error("Failed to update employee:", error);
			try {
				const response = await api.get("/employees");
				setEmployees(response.data.employees);
			} catch (refreshError) {
				console.error("Failed to refresh employees:", refreshError);
			}
			toast.error("Couldn't update the employee. Please try again.");
		} finally {
			setSavingEmployee(false);
		}
	};
	const deleteEmployee = async (employee) => {
		if (!window.confirm(`Delete ${employee.firstName} ${employee.lastName ?? ""}? This will remove this person's shifts and availability.`)) return;
		const promise = api.delete(`/employees/${employee.id}`);
		toast.promise(promise, {
			loading: "Deleting employee...",
			success: () => {
				setEmployees((prev) => prev.filter((item) => item.id !== employee.id));
				return "Employee deleted.";
			},
			error: (error) => {
				console.error("Failed to delete employee:", error);
				return "Failed to delete employee. Please try again.";
			}
		});
	};
	if (loading) return /* @__PURE__ */ jsx(LoadingPage, {});
	if (isError) return /* @__PURE__ */ jsx(ErrorPage, {});
	if (!company) return /* @__PURE__ */ jsx(CreateCompanyPage, {});
	return /* @__PURE__ */ jsxs("main", {
		className: Company_module_default.companyPage,
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: Company_module_default.pageHeader,
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: Company_module_default.eyebrow,
						children: "YOUR WORKSPACE"
					}),
					/* @__PURE__ */ jsx("h1", { children: company.name }),
					/* @__PURE__ */ jsx("p", {
						className: Company_module_default.pageDescription,
						children: "Manage your team here."
					})
				] }), /* @__PURE__ */ jsx("div", {
					className: Company_module_default.companyBadge,
					"aria-hidden": "true",
					children: /* @__PURE__ */ jsx("svg", {
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", { d: "M3.5 20.5h17M5.5 20.5V6.8l6.5-3.3 6.5 3.3v13.7M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 20.5v-4h4v4" })
					})
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: Company_module_default.contentCard,
				"aria-labelledby": "employees-heading",
				children: [/* @__PURE__ */ jsxs("div", {
					className: Company_module_default.sectionHeader,
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						id: "employees-heading",
						children: "Employees"
					}), /* @__PURE__ */ jsx("p", { children: "Keep your employee's details up to date." })] }), /* @__PURE__ */ jsxs("span", {
						className: Company_module_default.employeeCount,
						children: [
							employees.length,
							" ",
							employees.length === 1 ? "employee" : "employees"
						]
					})]
				}), employees.length === 0 ? /* @__PURE__ */ jsxs("div", {
					className: Company_module_default.emptyEmployees,
					children: [
						/* @__PURE__ */ jsx("div", {
							className: Company_module_default.emptyIcon,
							"aria-hidden": "true",
							children: /* @__PURE__ */ jsx("svg", {
								viewBox: "0 0 24 24",
								children: /* @__PURE__ */ jsx("path", { d: "M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 8h4M19 6v4" })
							})
						}),
						/* @__PURE__ */ jsx("h3", { children: "Start your team here" }),
						/* @__PURE__ */ jsx("p", { children: "Add your first employee below. You can then include them in your availability and shift planning." })
					]
				}) : /* @__PURE__ */ jsx("div", {
					className: Company_module_default.employeeList,
					children: employees.map((emp) => {
						const isEditing = editingEmployeeId === emp.id;
						return /* @__PURE__ */ jsxs("div", {
							className: Company_module_default.employeeRow,
							children: [isEditing ? /* @__PURE__ */ jsxs("div", {
								className: Company_module_default.editFields,
								children: [/* @__PURE__ */ jsx("input", {
									"aria-label": "First name",
									value: editFirstName,
									onChange: (event) => setEditFirstName(event.target.value),
									autoFocus: true
								}), /* @__PURE__ */ jsx("input", {
									"aria-label": "Last name",
									value: editLastName,
									onChange: (event) => setEditLastName(event.target.value),
									placeholder: "Last name"
								})]
							}) : /* @__PURE__ */ jsx("div", {
								className: Company_module_default.employeeInfo,
								children: /* @__PURE__ */ jsxs("span", {
									className: Company_module_default.employeeName,
									children: [
										emp.firstName,
										" ",
										emp.lastName
									]
								})
							}), /* @__PURE__ */ jsx("div", {
								className: Company_module_default.rowActions,
								children: isEditing ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									className: Company_module_default.textButton,
									onClick: cancelEditing,
									disabled: savingEmployee,
									children: "Cancel"
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									className: Company_module_default.saveButton,
									onClick: () => saveEmployee(emp),
									disabled: savingEmployee,
									children: savingEmployee ? "Saving…" : "Save"
								})] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									className: Company_module_default.iconButton,
									onClick: () => startEditing(emp),
									"aria-label": `Edit ${emp.firstName} ${emp.lastName ?? ""}`,
									title: "Edit employee",
									children: /* @__PURE__ */ jsx("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ jsx("path", { d: "m14 5 5 5M4 20l4.2-.9L19 8.3a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z" })
									})
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									className: `${Company_module_default.iconButton} ${Company_module_default.deleteButton}`,
									onClick: () => deleteEmployee(emp),
									"aria-label": `Delete ${emp.firstName} ${emp.lastName ?? ""}`,
									title: "Delete employee",
									children: /* @__PURE__ */ jsx("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ jsx("path", { d: "M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" })
									})
								})] })
							})]
						}, emp.id);
					})
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: Company_module_default.addEmployeeCard,
				"aria-labelledby": "add-employee-heading",
				children: [/* @__PURE__ */ jsxs("div", {
					className: Company_module_default.addEmployeeIntro,
					children: [/* @__PURE__ */ jsx("div", {
						className: Company_module_default.addIcon,
						"aria-hidden": "true",
						children: /* @__PURE__ */ jsx("svg", {
							viewBox: "0 0 24 24",
							children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12h14" })
						})
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						id: "add-employee-heading",
						children: "Add an employee"
					}), /* @__PURE__ */ jsx("p", { children: "Add someone to your team to include them in your rotas." })] })]
				}), /* @__PURE__ */ jsxs("form", {
					className: Company_module_default.employeeForm,
					onSubmit: createEmployee,
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: Company_module_default.formField,
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "firstName",
								children: "First name"
							}), /* @__PURE__ */ jsx("input", {
								id: "firstName",
								name: "firstName",
								type: "text",
								placeholder: "e.g. Alex",
								value: employeeFirstName,
								onChange: (event) => setEmployeeFirstName(event.target.value),
								required: true,
								maxLength: 80
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: Company_module_default.formField,
							children: [/* @__PURE__ */ jsxs("label", {
								htmlFor: "lastName",
								children: ["Last name ", /* @__PURE__ */ jsx("span", { children: "(optional)" })]
							}), /* @__PURE__ */ jsx("input", {
								id: "lastName",
								name: "lastName",
								type: "text",
								placeholder: "e.g. Taylor",
								value: employeeLastName,
								onChange: (event) => setEmployeeLastName(event.target.value),
								maxLength: 80
							})]
						}),
						/* @__PURE__ */ jsxs("button", {
							className: Company_module_default.primaryButton,
							type: "submit",
							disabled: creatingEmployee,
							children: [creatingEmployee ? "Adding…" : "Add employee", /* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								children: "+"
							})]
						})
					]
				})]
			})
		]
	});
};
var Company_default = UNSAFE_withComponentProps(Company);
var Unavailabilities_module_default = {
	unavailabilitiesPage: "_unavailabilitiesPage_1futn_1",
	selectDay: "_selectDay_1futn_15",
	chartContainer: "_chartContainer_1futn_111",
	unavailabilitiesChart: "_unavailabilitiesChart_1futn_127",
	corner: "_corner_1futn_147",
	timesHeader: "_timesHeader_1futn_169",
	smallTime: "_smallTime_1futn_193",
	employeeCell: "_employeeCell_1futn_209",
	unavailabilityCell: "_unavailabilityCell_1futn_253",
	unavailabilityBar: "_unavailabilityBar_1futn_295",
	deleteUnavailability: "_deleteUnavailability_1futn_325",
	startTimeIndicator: "_startTimeIndicator_1futn_403"
};
// src/pages/Unavailabilities/Unavailabilities.tsx
var Unavailabilities_exports = /* @__PURE__ */ __exportAll({ default: () => Unavailabilities_default });
var Unavailabilities = () => {
	const { user } = useAuth();
	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const daysOfWeek = [
		"MONDAY",
		"TUESDAY",
		"WEDNESDAY",
		"THURSDAY",
		"FRIDAY",
		"SATURDAY",
		"SUNDAY"
	];
	const times = [
		"01",
		"02",
		"03",
		"04",
		"05",
		"06",
		"07",
		"08",
		"09",
		"10",
		"11",
		"12",
		"13",
		"14",
		"15",
		"16",
		"17",
		"18",
		"19",
		"20",
		"21",
		"22",
		"23"
	];
	const [unavailabilities, setUnavailabilities] = useState([]);
	const [newUnavailability, setNewUnavailability] = useState();
	const [selectedDay, setSelectedDay] = useState("MONDAY");
	const [employees, setEmployees] = useState([]);
	const [startTimeIndicPos, setStartTimeIndicPos] = useState("");
	const [showStartTimeIndic, setShowStartTimeIndic] = useState(false);
	const selectedCellRef = useRef(null);
	useEffect(() => {
		const getUnavailabilityData = async () => {
			try {
				if (!user?.companyId) return;
				const [unavailabilitiesResponse, employeesResponse] = await Promise.all([api.get("/companies/availabilities"), api.get("/employees")]);
				setUnavailabilities(unavailabilitiesResponse.data.unavailabilities);
				setEmployees(employeesResponse.data.employees);
			} catch (error) {
				console.error("Failed to fetch unavailability data:", error);
				setIsError(true);
			} finally {
				setLoading(false);
			}
		};
		const handleClickOutside = (event) => {
			if (selectedCellRef.current && !selectedCellRef.current.contains(event.target)) {
				setShowStartTimeIndic(false);
				setNewUnavailability(void 0);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		getUnavailabilityData();
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);
	const createUnavailability = async (employeeId, startTime, endTime, day) => {
		const promise = api.post(`/employees/${employeeId}/availabilities`, {
			startTime,
			endTime,
			day
		});
		toast.promise(promise, {
			loading: "Creating availability...",
			success: (response) => {
				setUnavailabilities((prev) => [...prev, response.data.unavailability]);
				return "Availability created successfully!";
			},
			error: (error) => {
				console.error("Failed to create unavailability:", error);
				return "Failed to create availability. Please try again.";
			}
		});
	};
	const deleteUnavailability = async (employeeId, unavailabilityId) => {
		const promise = api.delete(`/employees/${employeeId}/availabilities/${unavailabilityId}`);
		toast.promise(promise, {
			loading: "Deleting availability...",
			success: () => {
				setUnavailabilities((prev) => prev.filter((a) => a.id !== unavailabilityId));
				return "Availability deleted successfully.";
			},
			error: (error) => {
				console.error("Failed to delete unavailability:", error);
				return "Failed to delete availability. Please try again.";
			}
		});
	};
	const handleUnavailabilityClick = (e, employeeId) => {
		const rect = e.currentTarget.getBoundingClientRect();
		const clickX = e.clientX - rect.left;
		const percentage = Math.min(Math.max(clickX / rect.width, 0), 1);
		const mins = Math.round(percentage * 1440 / 15) * 15;
		const hours = Math.floor(mins / 60);
		const minsRemainder = mins % 60;
		const time = String(hours).padStart(2, "0") + ":" + String(minsRemainder).padStart(2, "0");
		if (!newUnavailability) {
			setNewUnavailability({
				employeeId,
				startTime: time
			});
			setShowStartTimeIndic(true);
			setStartTimeIndicPos(String(percentage * 100));
			return;
		}
		if (newUnavailability.employeeId !== employeeId) {
			setNewUnavailability(void 0);
			setShowStartTimeIndic(false);
			return;
		}
		if (!newUnavailability.startTime) return;
		if (mins <= timeToMinutes(newUnavailability.startTime)) {
			toast.error("End time must be greater than start time");
			return;
		}
		createUnavailability(employeeId, newUnavailability.startTime, time, selectedDay.toUpperCase());
		setNewUnavailability(void 0);
		setShowStartTimeIndic(false);
	};
	if (loading) return /* @__PURE__ */ jsx(LoadingPage, {});
	if (isError) return /* @__PURE__ */ jsx(ErrorPage, {});
	if (!user?.companyId) return /* @__PURE__ */ jsx(CreateCompanyPage, {});
	if (employees.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: Unavailabilities_module_default.noEmployees,
		children: [
			"You have no employees yet. Please ",
			/* @__PURE__ */ jsx(Link, {
				to: "../company",
				children: "add employees"
			}),
			" to your company first."
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: Unavailabilities_module_default.unavailabilitiesPage,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: Unavailabilities_module_default.selectDay,
				children: [/* @__PURE__ */ jsx("label", {
					htmlFor: "selectedDay",
					children: "Choose a day"
				}), /* @__PURE__ */ jsx("select", {
					id: "selectedDay",
					value: selectedDay,
					onChange: (e) => {
						setSelectedDay(e.target.value);
						setNewUnavailability(void 0);
						setShowStartTimeIndic(false);
					},
					children: daysOfWeek.map((day) => /* @__PURE__ */ jsx("option", {
						value: day,
						children: day
					}, day))
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: Unavailabilities_module_default.chartContainer,
				children: /* @__PURE__ */ jsxs("div", {
					className: Unavailabilities_module_default.unavailabilitiesChart,
					children: [
						/* @__PURE__ */ jsx("div", { className: Unavailabilities_module_default.corner }),
						/* @__PURE__ */ jsx("div", {
							className: Unavailabilities_module_default.timesHeader,
							children: times.map((t) => /* @__PURE__ */ jsx("div", {
								className: Unavailabilities_module_default.smallTime,
								children: t
							}, t))
						}),
						employees.map((employee) => /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsxs("div", {
							className: Unavailabilities_module_default.employeeCell,
							children: [
								employee.firstName,
								" ",
								employee.lastName
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: Unavailabilities_module_default.unavailabilityCell,
							ref: newUnavailability?.employeeId === employee.id ? selectedCellRef : null,
							onClick: (e) => handleUnavailabilityClick(e, employee.id),
							children: [unavailabilities.filter((a) => a.employeeId === employee.id && a.day === selectedDay.toUpperCase()).map((a) => /* @__PURE__ */ jsx("div", {
								className: Unavailabilities_module_default.unavailabilityBar,
								onClick: (e) => e.stopPropagation(),
								title: `${a.startTime}-${a.endTime}`,
								style: {
									left: `${timeToMinutes(a.startTime) / 1440 * 100}%`,
									width: `${(timeToMinutes(a.endTime) - timeToMinutes(a.startTime)) / 1440 * 100}%`
								},
								children: /* @__PURE__ */ jsx("button", {
									className: Unavailabilities_module_default.deleteUnavailability,
									onClick: (e) => {
										e.stopPropagation();
										deleteUnavailability(a.employeeId, a.id);
									},
									children: "X"
								})
							}, a.id)), showStartTimeIndic && newUnavailability?.employeeId === employee.id && /* @__PURE__ */ jsx("div", {
								className: Unavailabilities_module_default.startTimeIndicator,
								style: { left: `${startTimeIndicPos}%` }
							})]
						})] }, employee.id))
					]
				})
			}),
			/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("p", { children: [
				"Press 2 points on an employee's cell to add a time when they are UNAVAILABLE. ",
				/* @__PURE__ */ jsx("br", {}),
				"Click the 'X' on an unavailability bar to delete it."
			] }) })
		]
	});
};
var Unavailabilities_default = UNSAFE_withComponentProps(Unavailabilities);
var SettingsPage_module_default = {
	settingsPage: "_settingsPage_182y8_1",
	pageHeader: "_pageHeader_182y8_27",
	settingsContainer: "_settingsContainer_182y8_61",
	section: "_section_182y8_77",
	sectionHeader: "_sectionHeader_182y8_93",
	sectionContent: "_sectionContent_182y8_127",
	formGrid: "_formGrid_182y8_137",
	inputGroup: "_inputGroup_182y8_149",
	formFooter: "_formFooter_182y8_219",
	primaryButton: "_primaryButton_182y8_231",
	dangerButton: "_dangerButton_182y8_265",
	dangerCard: "_dangerCard_182y8_277"
};
// src/pages/Settings/SettingsPage.tsx
var SettingsPage_exports = /* @__PURE__ */ __exportAll({ default: () => SettingsPage_default });
var SettingsPage = () => {
	const { user, setUser } = useAuth();
	const [firstName, setFirstName] = useState(user?.firstName ?? "");
	const [lastName, setLastName] = useState(user?.lastName ?? "");
	const [email, setEmail] = useState(user?.email ?? "");
	const [currentPassword, setCurrentPassword] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [loading, setLoading] = useState(false);
	useEffect(() => {
		setFirstName(user?.firstName ?? "");
		setLastName(user?.lastName ?? "");
		setEmail(user?.email ?? "");
	}, [user]);
	const handleProfileUpdate = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			const response = await api.patch("/auth/me", {
				firstName,
				lastName,
				email
			});
			setUser(response.data.user);
			toast.success("Personal information updated");
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to update information");
		} finally {
			setLoading(false);
		}
	};
	const handlePasswordUpdate = async (e) => {
		e.preventDefault();
		if (newPassword !== confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}
		if (newPassword.length < 8) {
			toast.error("Password must be at least 8 characters");
			return;
		}
		try {
			setLoading(true);
			await api.patch("/auth/me/password", {
				currentPassword,
				newPassword
			});
			setCurrentPassword("");
			setNewPassword("");
			setConfirmPassword("");
			toast.success("Password updated successfully");
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to update password");
		} finally {
			setLoading(false);
		}
	};
	const handleDeleteAccount = async () => {
		if (!window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;
		try {
			setLoading(true);
			await api.delete("/auth/me");
			setUser(null);
			toast.success("Account deleted");
			window.location.reload();
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to delete account");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: SettingsPage_module_default.settingsPage,
		children: [/* @__PURE__ */ jsx("header", {
			className: SettingsPage_module_default.pageHeader,
			children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", { children: "Settings" }), /* @__PURE__ */ jsx("p", { children: "Manage your account and preferences." })] })
		}), /* @__PURE__ */ jsxs("div", {
			className: SettingsPage_module_default.settingsContainer,
			children: [
				/* @__PURE__ */ jsx(SettingsSection, {
					title: "Personal information",
					description: "Update your personal details and email address.",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: handleProfileUpdate,
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: SettingsPage_module_default.formGrid,
								children: [/* @__PURE__ */ jsxs("div", {
									className: SettingsPage_module_default.inputGroup,
									children: [/* @__PURE__ */ jsx("label", {
										htmlFor: "firstName",
										children: "First name"
									}), /* @__PURE__ */ jsx("input", {
										id: "firstName",
										type: "text",
										value: firstName,
										onChange: (e) => setFirstName(e.target.value),
										required: true
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: SettingsPage_module_default.inputGroup,
									children: [/* @__PURE__ */ jsx("label", {
										htmlFor: "lastName",
										children: "Last name"
									}), /* @__PURE__ */ jsx("input", {
										id: "lastName",
										type: "text",
										value: lastName,
										onChange: (e) => setLastName(e.target.value)
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: SettingsPage_module_default.inputGroup,
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "email",
									children: "Email address"
								}), /* @__PURE__ */ jsx("input", {
									id: "email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									required: true
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: SettingsPage_module_default.formFooter,
								children: /* @__PURE__ */ jsx("button", {
									type: "submit",
									className: SettingsPage_module_default.primaryButton,
									disabled: loading,
									children: "Save changes"
								})
							})
						]
					})
				}),
				/* @__PURE__ */ jsx(SettingsSection, {
					title: "Password & security",
					description: "Keep your account secure by regularly updating your password.",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: handlePasswordUpdate,
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: SettingsPage_module_default.inputGroup,
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "currentPassword",
									children: "Current password"
								}), /* @__PURE__ */ jsx("input", {
									id: "currentPassword",
									type: "password",
									value: currentPassword,
									onChange: (e) => setCurrentPassword(e.target.value),
									autoComplete: "current-password",
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: SettingsPage_module_default.formGrid,
								children: [/* @__PURE__ */ jsxs("div", {
									className: SettingsPage_module_default.inputGroup,
									children: [/* @__PURE__ */ jsx("label", {
										htmlFor: "newPassword",
										children: "New password"
									}), /* @__PURE__ */ jsx("input", {
										id: "newPassword",
										type: "password",
										value: newPassword,
										onChange: (e) => setNewPassword(e.target.value),
										autoComplete: "new-password",
										required: true
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: SettingsPage_module_default.inputGroup,
									children: [/* @__PURE__ */ jsx("label", {
										htmlFor: "confirmPassword",
										children: "Confirm new password"
									}), /* @__PURE__ */ jsx("input", {
										id: "confirmPassword",
										type: "password",
										value: confirmPassword,
										onChange: (e) => setConfirmPassword(e.target.value),
										autoComplete: "new-password",
										required: true
									})]
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: SettingsPage_module_default.formFooter,
								children: /* @__PURE__ */ jsx("button", {
									type: "submit",
									className: SettingsPage_module_default.primaryButton,
									disabled: loading,
									children: "Update password"
								})
							})
						]
					})
				}),
				/* @__PURE__ */ jsx(SettingsSection, {
					title: "Danger zone",
					description: "Irreversible actions relating to your account.",
					children: /* @__PURE__ */ jsxs("div", {
						className: SettingsPage_module_default.dangerCard,
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Delete account" }), /* @__PURE__ */ jsx("p", { children: "Permanently delete your account and associated data. This action cannot be undone." })] }), /* @__PURE__ */ jsx("button", {
							type: "button",
							className: SettingsPage_module_default.dangerButton,
							onClick: handleDeleteAccount,
							disabled: loading,
							children: "Delete account"
						})]
					})
				})
			]
		})]
	});
};
var SettingsPage_default = UNSAFE_withComponentProps(SettingsPage);
var SettingsSection = ({ title, description, children }) => {
	return /* @__PURE__ */ jsxs("section", {
		className: SettingsPage_module_default.section,
		children: [/* @__PURE__ */ jsxs("div", {
			className: SettingsPage_module_default.sectionHeader,
			children: [/* @__PURE__ */ jsx("h2", { children: title }), description && /* @__PURE__ */ jsx("p", { children: description })]
		}), /* @__PURE__ */ jsx("div", {
			className: SettingsPage_module_default.sectionContent,
			children
		})]
	});
};
// \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-C7djdmOs.js",
		"imports": [
			"/assets/rolldown-runtime-XKyaHtl9.js",
			"/assets/jsx-runtime-CAMFscBd.js",
			"/assets/react-dom-B2-hplZX.js"
		],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-DFL2UfIt.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/react-dom-B2-hplZX.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/api-CSEdvErZ.js"
			],
			"css": ["/assets/root-BNzmryUM.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/LandingPage/LandingPage": {
			"id": "pages/LandingPage/LandingPage",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/LandingPage-BBzBG8dL.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/rolldown-runtime-XKyaHtl9.js"
			],
			"css": ["/assets/LandingPage-D1a6-sP4.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/SEOPages/Features": {
			"id": "pages/SEOPages/Features",
			"parentId": "root",
			"path": "features",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Features-DrHTfR4H.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/SEOLayout-K4I7M9vw.js",
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/lib-BcixRJq3.js"
			],
			"css": ["/assets/SEOLayout-19v0g2lg.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/SEOPages/StaffRotaSoftware": {
			"id": "pages/SEOPages/StaffRotaSoftware",
			"parentId": "root",
			"path": "staff-rota-software",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/StaffRotaSoftware-CFU7XTfl.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/SEOLayout-K4I7M9vw.js",
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/lib-BcixRJq3.js"
			],
			"css": ["/assets/SEOLayout-19v0g2lg.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/SEOPages/HowToManageEmployeeAvailability": {
			"id": "pages/SEOPages/HowToManageEmployeeAvailability",
			"parentId": "root",
			"path": "how-to-manage-employee-availability",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/HowToManageEmployeeAvailability-rIakU8cg.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/SEOLayout-K4I7M9vw.js",
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/lib-BcixRJq3.js"
			],
			"css": ["/assets/SEOLayout-19v0g2lg.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/SEOPages/HowToCreateWeeklyStaffRotas": {
			"id": "pages/SEOPages/HowToCreateWeeklyStaffRotas",
			"parentId": "root",
			"path": "how-to-create-weekly-staff-rotas",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/HowToCreateWeeklyStaffRotas-BPC3uiNL.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/SEOLayout-K4I7M9vw.js",
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/lib-BcixRJq3.js"
			],
			"css": ["/assets/SEOLayout-19v0g2lg.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/SEOPages/CommonStaffSchedulingMistakes": {
			"id": "pages/SEOPages/CommonStaffSchedulingMistakes",
			"parentId": "root",
			"path": "common-staff-scheduling-mistakes",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/CommonStaffSchedulingMistakes-9rlTakOc.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/SEOLayout-K4I7M9vw.js",
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/lib-BcixRJq3.js"
			],
			"css": ["/assets/SEOLayout-19v0g2lg.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Auth/Login": {
			"id": "pages/Auth/Login",
			"parentId": "root",
			"path": "login",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Login-DVEV0iHJ.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/helper-CWqQ63Qv.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": ["/assets/Login-rJS8vSXb.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Auth/Register": {
			"id": "pages/Auth/Register",
			"parentId": "root",
			"path": "register",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Register-BBnPLV9x.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/helper-CWqQ63Qv.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": ["/assets/Register-V_61f1fB.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"components/ProtectedRoute": {
			"id": "components/ProtectedRoute",
			"parentId": "root",
			"path": void 0,
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/ProtectedRoute-DWt5nWPV.js",
			"imports": [
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/LoadingPage-UArGtK63.js",
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/api-CSEdvErZ.js"
			],
			"css": ["/assets/LoadingPage-CkHA6Gu4.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"layouts/AppLayout": {
			"id": "layouts/AppLayout",
			"parentId": "components/ProtectedRoute",
			"path": void 0,
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/AppLayout-CAvBoIKD.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": ["/assets/AppLayout-BWAM7fYZ.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Dashboard/Dashboard": {
			"id": "pages/Dashboard/Dashboard",
			"parentId": "layouts/AppLayout",
			"path": "dashboard",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Dashboard-hGUx7H41.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/ErrorPage-DESwRIjM.js",
				"/assets/LoadingPage-UArGtK63.js"
			],
			"css": [
				"/assets/Dashboard-dzXHb14h.css",
				"/assets/ErrorPage-IXqakUex.css",
				"/assets/LoadingPage-CkHA6Gu4.css"
			],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Timetables/Timetables": {
			"id": "pages/Timetables/Timetables",
			"parentId": "layouts/AppLayout",
			"path": "timetables",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Timetables-BQ1Ll68j.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/ErrorPage-DESwRIjM.js",
				"/assets/LoadingPage-UArGtK63.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/CreateCompany-Bru98noj.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": [
				"/assets/Timetables-DpJXZLU_.css",
				"/assets/ErrorPage-IXqakUex.css",
				"/assets/LoadingPage-CkHA6Gu4.css",
				"/assets/CreateCompany-BFGzXQeF.css"
			],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Timetables/ManageTimetable": {
			"id": "pages/Timetables/ManageTimetable",
			"parentId": "layouts/AppLayout",
			"path": "timetables/:timetableId",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/ManageTimetable-Bnalzlps.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/helper-CWqQ63Qv.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/ErrorPage-DESwRIjM.js",
				"/assets/LoadingPage-UArGtK63.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": [
				"/assets/ManageTimetable-BR_CM6yx.css",
				"/assets/ErrorPage-IXqakUex.css",
				"/assets/LoadingPage-CkHA6Gu4.css"
			],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Company/Company": {
			"id": "pages/Company/Company",
			"parentId": "layouts/AppLayout",
			"path": "company",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Company-C2rB83id.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/ErrorPage-DESwRIjM.js",
				"/assets/LoadingPage-UArGtK63.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/CreateCompany-Bru98noj.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": [
				"/assets/Company-CQl8QYFq.css",
				"/assets/ErrorPage-IXqakUex.css",
				"/assets/LoadingPage-CkHA6Gu4.css",
				"/assets/CreateCompany-BFGzXQeF.css"
			],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Unavailabilities/Unavailabilities": {
			"id": "pages/Unavailabilities/Unavailabilities",
			"parentId": "layouts/AppLayout",
			"path": "availabilities",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Unavailabilities-Dbs2QNSB.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/lib-BcixRJq3.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/helper-CWqQ63Qv.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/ErrorPage-DESwRIjM.js",
				"/assets/LoadingPage-UArGtK63.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/CreateCompany-Bru98noj.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": [
				"/assets/Unavailabilities-DgwyAD21.css",
				"/assets/ErrorPage-IXqakUex.css",
				"/assets/LoadingPage-CkHA6Gu4.css",
				"/assets/CreateCompany-BFGzXQeF.css"
			],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Settings/SettingsPage": {
			"id": "pages/Settings/SettingsPage",
			"parentId": "layouts/AppLayout",
			"path": "settings",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/SettingsPage-CRbc3fRN.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-CAMFscBd.js",
				"/assets/api-CSEdvErZ.js",
				"/assets/AuthContext-rx-qVQZ6.js",
				"/assets/dist-vsZ9Pzfs.js",
				"/assets/react-dom-B2-hplZX.js"
			],
			"css": ["/assets/SettingsPage-tQjRTz_9.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-89a8d93e.js",
	"version": "89a8d93e",
	"sri": void 0
};
// \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_customRouteDiscovery": false,
	"unstable_enableNodeReadableStream": false,
	"unstable_optimizeDeps": false
};
var ssr = false;
var unstable_apiOnly = false;
var unstable_apiServerOrigin = void 0;
var isSpaMode = false;
var prerender = [
	"/",
	"/features",
	"/staff-rota-software",
	"/how-to-manage-employee-availability",
	"/how-to-create-weekly-staff-rotas",
	"/common-staff-scheduling-mistakes"
];
var routeDiscovery = { "mode": "initial" };
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"pages/LandingPage/LandingPage": {
		id: "pages/LandingPage/LandingPage",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: LandingPage_exports
	},
	"pages/SEOPages/Features": {
		id: "pages/SEOPages/Features",
		parentId: "root",
		path: "features",
		index: void 0,
		caseSensitive: void 0,
		module: Features_exports
	},
	"pages/SEOPages/StaffRotaSoftware": {
		id: "pages/SEOPages/StaffRotaSoftware",
		parentId: "root",
		path: "staff-rota-software",
		index: void 0,
		caseSensitive: void 0,
		module: StaffRotaSoftware_exports
	},
	"pages/SEOPages/HowToManageEmployeeAvailability": {
		id: "pages/SEOPages/HowToManageEmployeeAvailability",
		parentId: "root",
		path: "how-to-manage-employee-availability",
		index: void 0,
		caseSensitive: void 0,
		module: HowToManageEmployeeAvailability_exports
	},
	"pages/SEOPages/HowToCreateWeeklyStaffRotas": {
		id: "pages/SEOPages/HowToCreateWeeklyStaffRotas",
		parentId: "root",
		path: "how-to-create-weekly-staff-rotas",
		index: void 0,
		caseSensitive: void 0,
		module: HowToCreateWeeklyStaffRotas_exports
	},
	"pages/SEOPages/CommonStaffSchedulingMistakes": {
		id: "pages/SEOPages/CommonStaffSchedulingMistakes",
		parentId: "root",
		path: "common-staff-scheduling-mistakes",
		index: void 0,
		caseSensitive: void 0,
		module: CommonStaffSchedulingMistakes_exports
	},
	"pages/Auth/Login": {
		id: "pages/Auth/Login",
		parentId: "root",
		path: "login",
		index: void 0,
		caseSensitive: void 0,
		module: Login_exports
	},
	"pages/Auth/Register": {
		id: "pages/Auth/Register",
		parentId: "root",
		path: "register",
		index: void 0,
		caseSensitive: void 0,
		module: Register_exports
	},
	"components/ProtectedRoute": {
		id: "components/ProtectedRoute",
		parentId: "root",
		path: void 0,
		index: void 0,
		caseSensitive: void 0,
		module: ProtectedRoute_exports
	},
	"layouts/AppLayout": {
		id: "layouts/AppLayout",
		parentId: "components/ProtectedRoute",
		path: void 0,
		index: void 0,
		caseSensitive: void 0,
		module: AppLayout_exports
	},
	"pages/Dashboard/Dashboard": {
		id: "pages/Dashboard/Dashboard",
		parentId: "layouts/AppLayout",
		path: "dashboard",
		index: void 0,
		caseSensitive: void 0,
		module: Dashboard_exports
	},
	"pages/Timetables/Timetables": {
		id: "pages/Timetables/Timetables",
		parentId: "layouts/AppLayout",
		path: "timetables",
		index: void 0,
		caseSensitive: void 0,
		module: Timetables_exports
	},
	"pages/Timetables/ManageTimetable": {
		id: "pages/Timetables/ManageTimetable",
		parentId: "layouts/AppLayout",
		path: "timetables/:timetableId",
		index: void 0,
		caseSensitive: void 0,
		module: ManageTimetable_exports
	},
	"pages/Company/Company": {
		id: "pages/Company/Company",
		parentId: "layouts/AppLayout",
		path: "company",
		index: void 0,
		caseSensitive: void 0,
		module: Company_exports
	},
	"pages/Unavailabilities/Unavailabilities": {
		id: "pages/Unavailabilities/Unavailabilities",
		parentId: "layouts/AppLayout",
		path: "availabilities",
		index: void 0,
		caseSensitive: void 0,
		module: Unavailabilities_exports
	},
	"pages/Settings/SettingsPage": {
		id: "pages/Settings/SettingsPage",
		parentId: "layouts/AppLayout",
		path: "settings",
		index: void 0,
		caseSensitive: void 0,
		module: SettingsPage_exports
	}
};
var allowedActionOrigins = false;
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr, unstable_apiOnly, unstable_apiServerOrigin };
