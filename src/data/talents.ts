import type {Talent} from "../lib/talent.ts";

export const talents: Record<string, Talent> = {
	sora: {
		enabled: true,
		name: {
			last: "tokino",
			first: "sora",
			lastBefore: "toki",
			lastAfter: "kino",
			firstBefore: "so",
			firstAfter: "ora",
		},
		first: {
			mouth: {
				x: 0.4976303317535545,
				y: 0.5555555555555556,
				width: 0.995260663507109,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5476190476190477,
				y: 0.6250000000000001,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.12,
				xRight: 0.9276485788113695,
				y: 0.5174825174825175,
			},
			palettes: {
				hair: [
					["#120c1b", "#291323", "#542932", "#865147", "#b97f65", "#f2c8a4", "#fff6e9"],
					["#211123", "#563039", "#925953", "#bc8875", "#e9b399", "#ffe2c9", "#fffaf5"],
					["#201423", "#58353a", "#935e56", "#c2967e", "#edbfa0", "#ffe1c8", "#fffcf6"],
				],
				body: [
					["#100e34", "#302471", "#574bca", "#868ef8", "#a6baff", "#dcdfff", "#ffffff"],
					["#100b27", "#23104c", "#382076", "#503aa4", "#8764d4", "#b7a1fc", "#f4edff"],
					["#250c29", "#6b0d43", "#b61757", "#fc2a73", "#ff729e", "#ffbace", "#fff8fb"],
					["#1e172f", "#615882", "#c1badd", "#f3efff", "#ffffff", "#ffffff", "#ffffff"],
				],
				etc: [
					["#250c29", "#6b0d43", "#b61757", "#fc2a73", "#ff729e", "#ffbace", "#fff8fb"],
					["#22172a", "#714435", "#c99154", "#fefdcc", "#fffeda", "#fffff4", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.38,
			rotation: -10.71,
			mouth: {
				y: 0.598,
				width: 0.06,
			},
			nose: {
				y: 0.545,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.046,
				width: 0.091,
				y: 0.48,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	roboco: {
		enabled: true,
		name: {
			last: "",
			first: "roboco",
			lastBefore: "",
			lastAfter: "",
			firstBefore: "robo",
			firstAfter: "boco",
		},
		first: {
			mouth: {
				x: 0.5116,
				y: 0.5,
				width: 0.8887,
				hasSub: false,
				hasAdd: false,
				hasCutout: true,
			},
			nose: {
				x: 0.5351,
				y: 0.5,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.056,
				xRight: 0.9899,
				y: 0.494,
			},
			palettes: {
				hair: [
					["#0f0706", "#1f110e", "#331c19", "#4a2a27", "#6e3d3a", "#9a5650", "#dba69b"],
					["#2e0613", "#5f1733", "#8c2650", "#b5355f", "#d05671", "#e78389", "#ffc6be"],
				],
				body: [
					["#4a1634", "#95486d", "#cd7a9c", "#eaa1b6", "#f6bfc8", "#fbd6d5", "#fff1ee"],
					["#150818", "#2f1a3a", "#4a2d52", "#6b4474", "#93608f", "#c48fb4", "#f3d9ea"],
					["#3a3238", "#857b80", "#c2babb", "#eeeae6", "#f8f5f1", "#fdfbf8", "#ffffff"],
				],
				etc: [
					["#240003", "#5e0306", "#930a0b", "#c01411", "#df3526", "#f2776a", "#ffd9d0"],
					["#4a1136", "#9c3f7d", "#dd74b8", "#fb97dc", "#ffb3e6", "#ffcff0", "#fff2fb"],
					["#1f1a1e", "#575056", "#8f878c", "#bdb4b8", "#d6d0d4", "#ebe7ea", "#ffffff"],
				],
			},
		},
		second: {
			rotation: 9,
			faceCenterX: 0.555,
			mouth: {
				y: 0.3557,
				width: 0.0605,
			},
			nose: {
				y: 0.306,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0455,
				width: 0.075,
				y: 0.2515,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	miko: {
		enabled: true,
		name: {
			last: "sakura",
			first: "miko",
			lastBefore: "saku",
			lastAfter: "kura",
			firstBefore: "mi",
			firstAfter: "ko",
		},
		first: {
			mouth: {
				x: 0.5017,
				y: 0.52,
				width: 1,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.7738,
				y: 0.7345,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.0795,
				xRight: 0.9148,
				y: 0.5683,
			},
			palettes: {
				hair: [
					["#3a0822", "#a01e3f", "#dc4859", "#fa7580", "#ff9ea0", "#ffd3c0", "#fff1df"],
					["#29051d", "#70102f", "#ad2540", "#da4457", "#f1757c", "#ffaca3", "#ffe3d3"],
				],
				body: [
					["#22041a", "#590428", "#8c0334", "#bd0c4a", "#de3a6c", "#f2768e", "#fdd3d0"],
					["#2b2036", "#71657f", "#a99fb8", "#d5cfd9", "#ece7ea", "#fbf8f7", "#ffffff"],
					["#3a1420", "#8a4038", "#cc7a4c", "#f0b45f", "#fbd06c", "#ffe382", "#fff8c8"],
				],
				etc: [
					["#3d0b26", "#93284f", "#d64672", "#f27a8f", "#ffa6b4", "#ffd0da", "#fff4ef"],
					["#2e141c", "#7d4633", "#c0803f", "#ecb55c", "#fbd77c", "#fdeb98", "#fffbe0"],
					["#1b1c1c", "#4a4f3c", "#6d8450", "#8fb762", "#b5d07a", "#d9e58c", "#f8fbd4"],
				],
			},
		},
		second: {
			faceCenterX: 0.5006,
			mouth: {
				y: 0.4877,
				width: 0.0575,
			},
			nose: {
				y: 0.4342,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0416,
				width: 0.0735,
				y: 0.3895,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	suisei: {
		enabled: true,
		name: {
			last: "hoshimachi",
			first: "suisei",
			lastBefore: "hoshi",
			lastAfter: "machi",
			firstBefore: "sui",
			firstAfter: "sei",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.5263157894736842,
				width: 0.9850746268656716,
				hasSub: true,
			},
			nose: {
				x: 0.9215686274509803,
				y: 0.8888888888888888,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: true,
				xLeft: 0.12,
				xRight: 0.92,
				y: 0.5294117647058824,
			},
			palettes: {
				hair: [["#0a1126", "#193263", "#4c70af", "#88b6ec", "#a8dbff", "#e0faff", "#ffffff"]],
				body: [
					["#0a0a11", "#22212d", "#474651", "#72737a", "#a2a4aa", "#d3d6e0", "#ffffff"],
					["#08071c", "#151437", "#202058", "#2a2971", "#454695", "#8e9aca", "#f3f7ff"],
					["#181627", "#524f67", "#b6b5c6", "#f1f2f7", "#ffffff", "#ffffff", "#ffffff"],
				],
				etc: [
					["#211224", "#663a36", "#ab705c", "#e5b197", "#fdd7bb", "#ffead5", "#ffffff"],
					["#0c0b21", "#1a1940", "#302960", "#3d4284", "#6573af", "#acbfe2", "#ffffff"],
					["#0a0915", "#1e1d29", "#383a4a", "#5a5e71", "#838a9f", "#c0ccdf", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.500375939849624,
				width: 0.04962406015037594,
			},
			nose: {
				y: 0.4680451127819549,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.037,
				width: 0.069,
				y: 0.39924812030075185,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	azki: {
		enabled: true,
		name: {
			last: "",
			first: "aZKi",
			lastBefore: "",
			lastAfter: "",
			firstBefore: "az",
			firstAfter: "ZKi",
		},
		first: {
			mouth: {
				x: 0.492,
				y: 0.5152,
				width: 0.976,
				hasCutout: true,
			},
			nose: {
				x: 0.625,
				y: 0.5,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.0823,
				xRight: 0.8937,
				y: 0.5702,
			},
			palettes: {
				hair: [
					["#0d0609", "#2c1a21", "#412a35", "#573d49", "#775a69", "#a18294", "#dccbd6"],
					["#3d0a1e", "#8f2145", "#c43f6c", "#e7608f", "#f583a9", "#fcb0c8", "#ffe4ed"],
				],
				body: [
					["#43332c", "#8f7768", "#c0a998", "#e0d0c2", "#eee3d8", "#f8f1ea", "#fffdfa"],
					["#4a4356", "#9b93ad", "#cdc6da", "#f1eef6", "#f8f6fb", "#fcfbfe", "#ffffff"],
					["#080507", "#17111a", "#28202a", "#3b303c", "#594b5a", "#85758a", "#c9bdcc"],
				],
				etc: [
					["#3f2413", "#8a5a30", "#c08b52", "#e3b97c", "#f3d59c", "#fdebc0", "#fffbea"],
					["#6b1730", "#b53a5f", "#dd5f88", "#f0809f", "#f8a7bd", "#fdcfda", "#fff1f4"],
					["#1d4a2a", "#4d8f58", "#7fc787", "#abefb3", "#c9f7cc", "#e2fbe2", "#f8fff7"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.4106,
				width: 0.061,
			},
			nose: {
				y: 0.3621,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0446,
				width: 0.071,
				y: 0.3121,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	fubuki: {
		enabled: true,
		name: {
			last: "shirakami",
			first: "fubuki",
			lastBefore: "shira",
			lastAfter: "kami",
			firstBefore: "fubu",
			firstAfter: "buki",
		},
		first: {
			mouth: {
				x: 0.4969,
				y: 0.8609,
				width: 1.011,
				hasSub: true,
			},
			nose: {
				x: 0.4898,
				y: 0.7534,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1906,
				xRight: 0.92,
				y: 0.5242,
			},
			palettes: {
				hair: [
					["#211e2c", "#82797d", "#d1cbc9", "#fbf9f5", "#fffffa", "#ffffff", "#ffffff"],
					["#221e2a", "#6e6468", "#bcb1ae", "#ede8e6", "#fbf8f6", "#fffffd", "#ffffff"],
					["#090711", "#17151c", "#2a252b", "#3b373b", "#5e5661", "#9d939a", "#fffbfa"],
				],
				body: [
					["#211e2c", "#82797d", "#d1cbc9", "#fbf9f5", "#fffffa", "#ffffff", "#ffffff"],
					["#091632", "#22466c", "#5a9dc5", "#a2e1ff", "#c4f0ff", "#ecfcff", "#ffffff"],
					["#0b0913", "#17151c", "#2a252b", "#3c383c", "#5d5560", "#9d939a", "#fffbfa"],
				],
				etc: [["#1d1720", "#57494c", "#94827b", "#c2b4aa", "#e1d2c3", "#f8eee3", "#ffffff"]],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.4554118447923758,
				width: 0.044,
			},
			nose: {
				y: 0.3951667801225323,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.068,
				y: 0.3573859768550034,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	matsuri: {
		enabled: true,
		name: {
			last: "natsuiro",
			first: "matsuri",
			lastBefore: "natsu",
			lastAfter: "iro",
			firstBefore: "matsu",
			firstAfter: "ri",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.41025641025641024,
				width: 0.927536231884058,
				hasCutout: true,
			},
			nose: {
				x: 0.5862068965517241,
				y: 0.7681159420289855,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.07,
				xRight: 0.9,
				y: 0.5355191256830601,
			},
			palettes: {
				hair: [
					["#22151f", "#4a3339", "#69535a", "#927578", "#b18d87", "#eccaa9", "#fff9ec"],
					["#181423", "#302637", "#494253", "#716b80", "#a797ac", "#dbbfbd", "#fff3e6"],
				],
				body: [
					["#411d25", "#783421", "#be6230", "#f4a64b", "#ffbe5e", "#ffdc90", "#fffbea"],
					["#09070b", "#141015", "#201b1c", "#312d2f", "#4d4241", "#848087", "#f8f6ff"],
					["#131825", "#384256", "#92a3b2", "#e1e9ed", "#f0f6fa", "#fbfeff", "#ffffff"],
				],
				etc: [
					["#102014", "#223515", "#507721", "#a8da45", "#cefc5c", "#eaff94", "#ffffe6"],
					["#391823", "#792d1a", "#ad5128", "#df893e", "#ffbf59", "#ffe289", "#fffce8"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.593,
				width: 0.058,
			},
			nose: {
				y: 0.53,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.05,
				width: 0.087,
				y: 0.482,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.92},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.68},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.95},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.94},
				],
			},
		},
	},

	aki: {
		enabled: true,
		name: {
			last: "rosenthal",
			first: "aki",
			lastBefore: "rose",
			lastAfter: "thal",
			firstBefore: "aki",
			firstAfter: "ki",
		},
		first: {
			nose: {
				x: 0.4375,
				y: 0.3076923076923077,
				hasSub: true,
				hasAdd: true,
			},
			mouth: {
				x: 0.509090909090909,
				y: 0.35,
				width: 0.8363636363636363,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.0533,
				xRight: 0.9176,
				y: 0.5472,
			},
			palettes: {
				hair: [["#30061f", "#68303e", "#ba715d", "#eead86", "#f8dcae", "#fff1c8", "#ffffff"]],
				body: [
					["#200a2a", "#453773", "#7472ae", "#959ade", "#b6caff", "#cfe3ff", "#ffffff"],
					["#240c25", "#33234a", "#353581", "#4654af", "#556dd4", "#8faaff", "#ffffff"],
					["#320d29", "#6a446a", "#a499bd", "#cabbe1", "#e4d7f4", "#fbf9fe", "#ffffff"],
				],
				etc: [
					["#270320", "#590c31", "#9c1453", "#d51463", "#ff3587", "#ff92b7", "#ffffff"],
					["#211a20", "#42502a", "#617f2d", "#92b24e", "#c1fc5b", "#efffab", "#ffffff"],
				],
			},
		},
		second: {
			rotation: -2.5,
			faceCenterX: 0.494,
			mouth: {
				y: 0.406,
				width: 0.046,
			},
			nose: {
				y: 0.345,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04,
				width: 0.069,
				y: 0.307,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88}],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.86},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	haato: {
		enabled: true,
		name: {
			last: "akai",
			first: "haato",
			lastBefore: "aka",
			lastAfter: "kai",
			firstBefore: "haa",
			firstAfter: "aato",
		},
		first: {
			mouth: {
				x: 0.5038167938931297,
				y: 0.8928571428571429,
				width: 0.9770992366412213,
				hasSub: true,
			},
			nose: {
				x: 0.6818181818181818,
				y: 0.3888888888888889,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.095,
				xRight: 0.94,
				y: 0.49523809523809526,
			},
			palettes: {
				hair: [
					["#31142a", "#88413a", "#d4936e", "#ffe3ae", "#fff0cd", "#fffbe9", "#ffffff"],
					["#301327", "#793538", "#bd7553", "#f9d3a7", "#ffdfc1", "#fff2dc", "#ffffff"],
				],
				body: [
					["#0b1027", "#16255a", "#274480", "#3d70b8", "#69a3e1", "#bfdcff", "#ffffff"],
					["#230e20", "#660f36", "#9d2246", "#de445d", "#fe7990", "#ffc1cb", "#fffafa"],
					["#1e172c", "#675979", "#cbbdcd", "#fff9f4", "#fffffd", "#ffffff", "#ffffff"],
				],
				etc: [
					["#230e20", "#660f36", "#9d2246", "#de445d", "#fe7990", "#ffc1cb", "#fffafa"],
					["#0b1027", "#16255a", "#274480", "#3d70b8", "#69a3e1", "#bfdcff", "#ffffff"],
					["#281522", "#773735", "#c8804f", "#ffdb90", "#ffeab3", "#fff6d9", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.488,
			rotation: -1.6,
			mouth: {
				y: 0.3785,
				width: 0.043,
			},
			nose: {
				y: 0.339,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.041,
				width: 0.077,
				y: 0.29,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	aqua: {
		enabled: true,
		name: {
			last: "minato",
			first: "aqua",
			lastBefore: "mina",
			lastAfter: "to",
			firstBefore: "aqu",
			firstAfter: "qua",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.30158730158730157,
				width: 0.9545454545454546,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5454545454545454,
				y: 0.5531914893617021,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.15335463258785942,
				xRight: 0.939297124600639,
				y: 0.5402843601895735,
			},
			palettes: {
				hair: [
					["#270e27", "#69305b", "#a85186", "#da91c3", "#f2b6e2", "#ffdcf4", "#ffffff"],
					["#101438", "#275889", "#6a9fce", "#a4e8ff", "#cdf6ff", "#eafaff", "#ffffff"],
				],
				body: [
					["#07061c", "#121440", "#242663", "#383b7a", "#575996", "#7379ac", "#edf1ff"],
					["#302235", "#736287", "#b5a4c7", "#e7dff0", "#f6f2fa", "#fdfbff", "#ffffff"],
				],
				etc: [
					["#05071b", "#0b0e32", "#121643", "#191e55", "#383b80", "#6267ab", "#d8dbfd"],
					["#110d26", "#1f1f48", "#373862", "#4e5196", "#7e80b4", "#b5b8d5", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.496,
			mouth: {
				y: 0.532,
				width: 0.049,
			},
			nose: {
				y: 0.499,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.046,
				width: 0.082,
				y: 0.439,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.76},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.7},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.85}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.82},
				],
			},
		},
	},

	shion: {
		enabled: true,
		name: {
			last: "murasaki",
			first: "shion",
			lastBefore: "mura",
			lastAfter: "saki",
			firstBefore: "shio",
			firstAfter: "ion",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.165,
				xRight: 0.931,
				y: 0.5827814569536424,
			},
			nose: {
				x: 0.4583333333333333,
				y: 0.8048780487804879,
				hasSub: true,
			},
			mouth: {
				x: 0.4793814432989691,
				y: 0.5517241379310345,
				width: 1.15,
				hasSub: true,
			},
			palettes: {
				hair: [["#0f0b12", "#4b404f", "#9a8d9d", "#d9ccda", "#ecdfe8", "#f6edf3", "#fffafa"]],
				body: [
					["#060407", "#19171d", "#31303b", "#434051", "#5c4f66", "#8a7d90", "#f4eef6"],
					["#09060c", "#25182f", "#4d3363", "#744a8f", "#9055a6", "#b27fc6", "#f3e4f8"],
					["#0b0912", "#271e30", "#44405a", "#716b8d", "#9f9ab2", "#dad0dd", "#fef9f4"],
				],
				etc: [
					["#1a0812", "#572042", "#ac508c", "#ec6da7", "#ff7cb2", "#ffb3d2", "#fff2f8"],
					["#1c0f0a", "#553525", "#a98044", "#e0b950", "#fff45f", "#fffba0", "#fffff0"],
					["#0a0a14", "#302d4d", "#5e5fa1", "#877bee", "#9cbefe", "#e3e9fb", "#fefaf3"],
					["#08120a", "#1f2e1a", "#4e7d2c", "#71c935", "#92e742", "#c0f95a", "#f8ffe0"],
				],
			},
		},
		second: {
			faceCenterX: 0.4975,
			mouth: {
				y: 0.6295,
				width: 0.0411,
			},
			nose: {
				y: 0.5888,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0422,
				width: 0.0732,
				y: 0.5442,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	ayame: {
		enabled: true,
		name: {
			last: "nakiri",
			first: "ayame",
			lastBefore: "naki",
			lastAfter: "kiri",
			firstBefore: "aya",
			firstAfter: "yame",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.07,
				xRight: 0.89,
				y: 0.4858757062146893,
			},
			nose: {
				x: 0.3103448275862069,
				y: 0.8734177215189873,
				hasSub: true,
			},
			mouth: {
				x: 0.4965986394557823,
				y: 0.4189189189189189,
				width: 0.773,
				hasSub: true,
				hasCutout: true,
			},
			palettes: {
				hair: [
					["#100f16", "#4a414b", "#99868e", "#d7cbd0", "#ebe6eb", "#f6f5fa", "#ffffff"],
					["#220e17", "#690e23", "#b3213a", "#dc4357", "#e6848a", "#f7bbc0", "#fffafa"],
				],
				body: [
					["#080710", "#161522", "#262633", "#383643", "#544854", "#94828a", "#fff6f5"],
					["#140102", "#470006", "#780207", "#a6030b", "#d12c44", "#ff8d8a", "#fff7ef"],
					["#08080a", "#0d1715", "#192829", "#233735", "#4a6357", "#81aaa2", "#f9fffd"],
				],
				etc: [
					["#1b0308", "#560719", "#8c0c21", "#c22246", "#ec5562", "#fb9898", "#fff3e8"],
					["#200607", "#713105", "#b77123", "#f5b740", "#ffdc56", "#fff398", "#fffff2"],
					["#190f15", "#573e42", "#ab8383", "#e5c4ba", "#f7e0d9", "#fff6ef", "#ffffff"],
				],
			},
		},
		second: {
			rotation: -14.5,
			faceCenterX: 0.4004,
			mouth: {
				y: 0.58,
				width: 0.05,
			},
			nose: {
				y: 0.534,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04,
				width: 0.071,
				y: 0.491,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.87,
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.8,
					},
				],
			},
		},
	},

	choco: {
		enabled: true,
		name: {
			last: "yuzuki",
			first: "choco",
			lastBefore: "yuzu",
			lastAfter: "zuki",
			firstBefore: "choco",
			firstAfter: "choco",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.1869,
				xRight: 0.8957,
				y: 0.5168,
			},
			nose: {
				x: 0.6364,
				y: 0.5,
				hasSub: true,
			},
			mouth: {
				x: 0.4859,
				y: 0.4783,
				width: 1.0254,
				hasSub: true,
			},
			palettes: {
				hair: [
					["#260e09", "#7d3b20", "#c98a56", "#efca8a", "#f6dda6", "#fdf2cd", "#fffdf2"],
					["#2a0609", "#8c1f2b", "#c83a4c", "#ea5a70", "#f28688", "#f9b9a8", "#fff0e2"],
				],
				body: [
					["#360e1d", "#8f3f60", "#cf87a1", "#f7c5d0", "#fcd9e0", "#ffebef", "#ffffff"],
					["#1a1630", "#6d699b", "#b2addb", "#e7e4f5", "#f5f3fb", "#fdfcff", "#ffffff"],
					["#04040f", "#0b0d28", "#171a3d", "#272c58", "#434d82", "#7a86bc", "#e0e5fa"],
				],
				etc: [
					["#26100c", "#7a4f22", "#bc8d42", "#f0cb86", "#fbe2ad", "#fff3d8", "#ffffff"],
					["#07061a", "#1f1c3c", "#38335c", "#574f86", "#7d76b2", "#b3b0e0", "#f3f2ff"],
				],
			},
		},
		second: {
			rotation: -6.3,
			faceCenterX: 0.4495,
			mouth: {
				y: 0.5328,
				width: 0.056,
			},
			nose: {
				y: 0.4967,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0363,
				width: 0.0712,
				y: 0.4382,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	subaru: {
		enabled: true,
		name: {
			last: "oozora",
			first: "subaru",
			lastBefore: "oozo",
			lastAfter: "zora",
			firstBefore: "suba",
			firstAfter: "baru",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.1661,
				xRight: 0.972,
				y: 0.5743,
			},
			nose: {
				x: 0.3268,
				y: 0.9217,
				hasSub: true,
				hasAdd: true,
			},
			mouth: {
				x: 0.4908,
				y: 0.4949,
				width: 0.9564,
				hasSub: true,
			},
			palettes: {
				hair: [["#0a0708", "#231b1e", "#3a3031", "#564a49", "#72655f", "#a3969b", "#f3ecee"]],
				body: [
					["#1d1a08", "#5e5a1c", "#a4a23f", "#dde066", "#eaef74", "#f6f59a", "#fffff0"],
					["#1a1417", "#5f5254", "#bdaeb1", "#f2e8e5", "#fdf4ee", "#fffaf6", "#ffffff"],
					["#1c0503", "#6b0d06", "#b0230f", "#e94a1a", "#fb6a35", "#ff9a70", "#fff1e8"],
				],
				etc: [
					["#04161f", "#164a66", "#36809f", "#45c4dc", "#62e0ef", "#a5f5fb", "#f4ffff"],
					["#1a0403", "#5a0a07", "#8f150d", "#b8261a", "#d9482f", "#ee8a78", "#fff0ec"],
					["#2a1503", "#7a4a0c", "#c98a1c", "#f8c831", "#fee64d", "#fff39a", "#fffff0"],
					["#04050f", "#0f1a3f", "#1f326e", "#3350a0", "#5a7ad0", "#98b2f5", "#f2f6ff"],
				],
			},
		},
		second: {
			faceCenterX: 0.499,
			mouth: {
				y: 0.452,
				width: 0.0605,
			},
			nose: {
				y: 0.415,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0455,
				width: 0.0815,
				y: 0.3565,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	mio: {
		enabled: true,
		name: {
			last: "ookami",
			first: "mio",
			lastBefore: "oo",
			lastAfter: "kami",
			firstBefore: "mi",
			firstAfter: "o",
		},
		first: {
			mouth: {
				x: 0.5025906735751295,
				y: 0.46875,
				width: 0.7772020725388601,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5128205128205128,
				y: 0.71875,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.15,
				xRight: 0.91,
				y: 0.5251396648044693,
			},
			palettes: {
				hair: [
					["#09080c", "#151319", "#222024", "#312e30", "#4d4755", "#88809a", "#e8e4fa"],
					["#200a0c", "#4d111a", "#7b1a25", "#b32835", "#dc4e57", "#f48791", "#fff1ed"],
				],
				body: [
					["#090811", "#18161f", "#252330", "#383540", "#544f68", "#928aa6", "#ece6ff"],
					["#25080c", "#630e19", "#961122", "#c31c39", "#ea4358", "#ff8480", "#fff6f1"],
					["#271927", "#655165", "#a595b1", "#e4dcef", "#fffbfa", "#fffefd", "#ffffff"],
				],
				etc: [
					["#260f10", "#77311e", "#b45a1c", "#e99e43", "#ffcb54", "#fff69b", "#ffffff"],
					["#2a0a13", "#780d19", "#a9182b", "#c32138", "#f54a55", "#ff8478", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.519,
				width: 0.05,
			},
			nose: {
				y: 0.475,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.064,
				y: 0.437,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.79},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.65},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.85},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
				],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.98}],
			},
		},
	},

	okayu: {
		enabled: true,
		name: {
			last: "nekomata",
			first: "okayu",
			lastBefore: "neko",
			lastAfter: "mata",
			firstBefore: "oka",
			firstAfter: "kayu",
		},
		first: {
			mouth: {
				x: 0.49056603773584906,
				y: 0.45454545454545453,
				width: 1.1,
				hasSub: true,
				hasAdd: true,
				hasCutout: true,
			},
			nose: {
				x: 0.45,
				y: 0.8260869565217391,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.14,
				xRight: 0.91,
				y: 0.5402298850574713,
			},
			palettes: {
				hair: [
					["#20152d", "#57416b", "#b499d4", "#f4e4ff", "#fff3ff", "#fffaff", "#ffffff"],
					["#1f1232", "#513671", "#9d70c5", "#e7c6ff", "#f7deff", "#ffeeff", "#ffffff"],
				],
				body: [
					["#0b0b12", "#292735", "#494956", "#787d80", "#a5a8b6", "#d4d5e0", "#ffffff"],
					["#1e0e2f", "#562075", "#9337b1", "#d36aed", "#f69bff", "#ffcaff", "#ffffff"],
					["#090710", "#191821", "#28272f", "#3a383d", "#5d5967", "#94919c", "#ffffff"],
				],
				etc: [
					["#211132", "#57296d", "#9752b5", "#d391e8", "#f1baff", "#fbdcff", "#ffffff"],
					["#1a1523", "#635771", "#bbb0ce", "#f7f4ff", "#ffffff", "#ffffff", "#ffffff"],
					["#090710", "#15141a", "#24232a", "#353535", "#585560", "#898692", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.4991289198606272,
			mouth: {
				y: 0.448,
				width: 0.047,
			},
			nose: {
				y: 0.3980836236933798,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.044,
				width: 0.087,
				y: 0.356,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	korone: {
		enabled: true,
		name: {
			last: "inugami",
			first: "korone",
			lastBefore: "inu",
			lastAfter: "gami",
			firstBefore: "koro",
			firstAfter: "rone",
		},
		first: {
			mouth: {
				x: 0.515625,
				y: 0.45454545454545453,
				width: 0.875,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.4230769230769231,
				y: 0.851851851851852,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.11,
				xRight: 0.89,
				y: 0.49206349206349204,
			},
			palettes: {
				hair: [
					["#190f1c", "#49212c", "#7a4245", "#a6706a", "#d89b83", "#f5c3a9", "#fff8e9"],
					["#160b17", "#381a29", "#582d31", "#844d45", "#b97860", "#e4a285", "#fff0db"],
					["#24121e", "#713344", "#a96463", "#d39c94", "#f1baa5", "#ffdfc3", "#fffaf4"],
				],
				body: [
					["#221426", "#744839", "#c59957", "#fae79a", "#fff3bd", "#fffade", "#ffffff"],
					["#260b1c", "#721b3d", "#b63254", "#ec5f7a", "#ff8b9b", "#ffc6d1", "#fffafa"],
					["#0e122c", "#244568", "#41889f", "#7ec9d5", "#b2eef1", "#d6ffff", "#ffffff"],
					["#13121e", "#424052", "#878994", "#d1d8d5", "#edf4ef", "#f9ffff", "#ffffff"],
				],
				etc: [
					["#260b1c", "#721b3d", "#b63254", "#ec5f7a", "#ff8b9b", "#ffc6d1", "#fffafa"],
					["#0e122c", "#244568", "#41889f", "#7ec9d5", "#b2eef1", "#d6ffff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.376,
				width: 0.051,
			},
			nose: {
				y: 0.342,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.065,
				y: 0.283,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	pekora: {
		enabled: true,
		name: {
			last: "usada",
			first: "pekora",
			lastBefore: "usa",
			lastAfter: "sada",
			firstBefore: "peko",
			firstAfter: "kora",
		},
		first: {
			mouth: {
				x: 0.50435,
				y: 0.35562,
				width: 0.75102,
				hasSub: true,
				hasAdd: true,
				hasCutout: true,
			},
			nose: {
				x: 0.51742,
				y: 0.79594,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.15922,
				xRight: 0.89092,
				y: 0.50764,
			},
			palettes: {
				hair: [
					["#141329", "#354576", "#718ac4", "#acc0f2", "#cddaff", "#eff5ff", "#ffffff"],
					["#1b182c", "#757696", "#bbc1d6", "#f6f8ff", "#ffffff", "#ffffff", "#ffffff"],
					["#0d0e25", "#272957", "#434575", "#5f6aaf", "#8a9dd7", "#bdd2ff", "#f7ffff"],
					["#181729", "#484760", "#8686a5", "#bdbdd7", "#d7dbf4", "#f3f4ff", "#ffffff"],
				],
				body: [
					["#1b182c", "#757696", "#bbc1d6", "#f6f8ff", "#ffffff", "#ffffff", "#ffffff"],
					["#080e32", "#162679", "#2445bc", "#4375f5", "#76abff", "#b4dcff", "#f1fcff"],
					["#10142a", "#2d5079", "#678fcf", "#a0cdfb", "#bce6ff", "#eaf8ff", "#ffffff"],
					["#151529", "#494f6c", "#98a1bb", "#dce5f1", "#f0f6ff", "#ffffff", "#ffffff"],
				],
				etc: [
					["#2d0c20", "#751633", "#d74323", "#ff8437", "#ffb664", "#ffe1b4", "#fffff2"],
					["#080e32", "#162679", "#2445bc", "#4375f5", "#76abff", "#b4dcff", "#f1fcff"],
					["#10142a", "#2d5079", "#678fcf", "#a0cdfb", "#bce6ff", "#eaf8ff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.522,
				width: 0.045,
			},
			nose: {
				y: 0.48433333333333334,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.033,
				width: 0.055,
				y: 0.44666666666666666,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	flare: {
		enabled: true,
		name: {
			last: "shiranui",
			first: "flare",
			lastBefore: "shira",
			lastAfter: "nui",
			firstBefore: "fla",
			firstAfter: "are",
		},
		first: {
			mouth: {
				x: 0.4934210526315789,
				y: 0.39473684210526316,
				width: 0.9473684210526315,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.47619047619047616,
				y: 0.8626666666666667,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.13,
				xRight: 0.95,
				y: 0.48872180451127817,
			},
			palettes: {
				hair: [
					["#3e171b", "#7d3030", "#b86447", "#e7aa73", "#ffcb91", "#ffe4af", "#fff4d6"],
					["#422522", "#8d5b50", "#cdbbb3", "#e5e4e6", "#f7f5f7", "#fbfbff", "#ffffff"],
				],
				body: [
					["#040619", "#071439", "#0c2e5b", "#23558a", "#4685b3", "#82bee2", "#e3faff"],
					["#1b2435", "#58708c", "#89a7bc", "#bedbe4", "#e2edf1", "#fbfafa", "#ffffff"],
					["#07173c", "#154678", "#3b7abb", "#6db1f0", "#a4dbfc", "#d0f4ff", "#ffffff"],
				],
				etc: [
					["#210914", "#510f13", "#8b1c14", "#dc2409", "#f44c22", "#ff9263", "#ffede7"],
					["#060820", "#171031", "#221a4a", "#392d6c", "#6063b7", "#9dbeed", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.4995,
			mouth: {
				y: 0.525,
				width: 0.068,
			},
			nose: {
				y: 0.48,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.043,
				width: 0.078,
				y: 0.421,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.76},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.66},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.84},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	noel: {
		enabled: true,
		name: {
			last: "shirogane",
			first: "noel",
			lastBefore: "shiro",
			lastAfter: "gane",
			firstBefore: "no",
			firstAfter: "el",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.0324,
				xRight: 0.845,
				y: 0.5727,
			},
			nose: {
				x: 0.3089,
				y: 0.8147,
				hasSub: true,
			},
			mouth: {
				x: 0.4992,
				y: 0.289,
				width: 0.946,
				hasSub: true,
				hasCutout: true,
			},
			palettes: {
				hair: [["#0c0709", "#46393f", "#85767d", "#c0b3b9", "#dfd2d8", "#f3e9ed", "#fffbfd"]],
				body: [
					["#1d1210", "#5d4c47", "#a08c84", "#cbbeb3", "#ecdfd3", "#fbf1e8", "#fffdf9"],
					["#07060a", "#191a20", "#2c2e36", "#474851", "#6a6a76", "#a69da5", "#fff6f0"],
					["#07080d", "#161a27", "#29324a", "#3b4b66", "#536883", "#84a0bd", "#e4f1fb"],
				],
				etc: [
					["#140a08", "#45291a", "#875f3f", "#c4925f", "#f0c084", "#feeab5", "#fffbee"],
					["#0a0708", "#1c1616", "#352b29", "#514540", "#776a60", "#ab9a8a", "#efe7dc"],
					["#120d0f", "#4a4044", "#857a7d", "#bdb1b0", "#e3dad4", "#f8f2ea", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.4988,
			mouth: {
				y: 0.4785,
				width: 0.0635,
			},
			nose: {
				y: 0.4365,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0467,
				width: 0.0775,
				y: 0.3665,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	marine: {
		enabled: true,
		name: {
			last: "houshou",
			first: "marine",
			lastBefore: "hou",
			lastAfter: "shou",
			firstBefore: "mari",
			firstAfter: "rine",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.10975609756097561,
				xRight: 0.926829268292683,
				y: 0.6645569620253164,
			},
			nose: {
				x: 0.5138888888888888,
				y: 0.5,
				hasSub: true,
				hasAdd: true,
			},
			mouth: {
				x: 0.4971590909090909,
				y: 0.4791666666666667,
				width: 0.9318181818181818,
				hasSub: true,
				hasAdd: true,
				hasCutout: true,
			},
			palettes: {
				hair: [["#140206", "#3d0d18", "#6f2334", "#a34458", "#bf6275", "#dc8e97", "#fff0f0"]],
				body: [
					["#0e0102", "#32060c", "#641826", "#96343a", "#b34d4a", "#d8807a", "#ffe9e2"],
					["#040304", "#121013", "#242327", "#37363b", "#48474a", "#7a7874", "#f6f1ea"],
					["#0b080e", "#372d3c", "#7a7390", "#aeaacb", "#d9d5ee", "#f0eefb", "#ffffff"],
				],
				etc: [
					["#0b0002", "#2b0309", "#560a19", "#85142a", "#a82f45", "#dc6a7e", "#ffeef0"],
					["#140803", "#4a2a13", "#8a6234", "#c99a58", "#edcf83", "#fff3b0", "#fffff0"],
					["#0e0504", "#47241c", "#85563f", "#b8957a", "#d8c1a4", "#f2e4ca", "#fffcf2"],
					["#02060d", "#0d2f4c", "#1a7b9b", "#39c3d8", "#5be6fc", "#a4fdfc", "#f8fef6"],
				],
			},
		},
		second: {
			faceCenterX: 0.4984,
			mouth: {
				y: 0.6036,
				width: 0.0656,
			},
			nose: {
				y: 0.5552,
			},
			eyes: {
				sides: "right",
				faceCenterXToEyeDistance: 0.0496,
				width: 0.0804,
				y: 0.4984,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	kanata: {
		enabled: true,
		name: {
			last: "amane",
			first: "kanata",
			lastBefore: "ama",
			lastAfter: "ne",
			firstBefore: "kana",
			firstAfter: "ta",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.47619047619047616,
				width: 1.6097560975609757,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.4479166666666667,
				y: 0.8214285714285714,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.11,
				xRight: 0.89,
				y: 0.4954954954954955,
			},
			palettes: {
				hair: [
					["#191830", "#485179", "#98a1b9", "#d0d4de", "#e4e8f1", "#f4f8ff", "#ffffff"],
					["#070915", "#081941", "#093387", "#1a5ce8", "#4385ff", "#84cafa", "#eafaff"],
					["#2f1624", "#7d343e", "#ca7284", "#ffb9c2", "#ffd3d8", "#ffeaf0", "#ffffff"],
				],
				body: [
					["#08152e", "#112b73", "#2063c9", "#418ce8", "#71bbff", "#98e6fa", "#ecffff"],
					["#252132", "#6b6576", "#b2aebe", "#e9e5e4", "#f6f2f1", "#fffaf7", "#ffffff"],
					["#06040a", "#150f18", "#241c25", "#342930", "#4d4449", "#716468", "#ccc1c6"],
				],
				etc: [
					["#321b0b", "#71491f", "#b58652", "#dbb86f", "#ffdf7e", "#fffac4", "#ffffff"],
					["#040822", "#0a1f68", "#1854b8", "#3380eb", "#639fee", "#9ce2eb", "#e5feff"],
					["#132139", "#326891", "#68b6d2", "#ade2ea", "#c6eaf2", "#e8f8ff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.499,
			mouth: {
				y: 0.526,
				width: 0.044,
			},
			nose: {
				y: 0.482,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.044,
				width: 0.084,
				y: 0.426,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.66},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.57},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.68},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.85},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.85},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.67},
				],
			},
		},
	},

	coco: {
		enabled: true,
		name: {
			last: "kiryu",
			first: "coco",
			lastBefore: "ki",
			lastAfter: "ryu",
			firstBefore: "coco",
			firstAfter: "coco",
		},
		first: {
			mouth: {
				x: 0.49107142857142855,
				y: 0.6923076923076923,
				width: 0.9642857142857143,
				hasSub: true,
			},
			nose: {
				x: 0.46875,
				y: 0.6944444444444445,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.2,
				xRight: 0.8976744186046511,
				y: 0.5,
			},
			palettes: {
				hair: [
					["#2c0f1b", "#8b2431", "#d65538", "#fd945e", "#ffb774", "#ffe0ad", "#fffff2"],
					["#37152b", "#9e4025", "#e99b2b", "#fcfa60", "#ffff99", "#fffeda", "#ffffff"],
					["#100916", "#2d0b1c", "#460e28", "#552039", "#8a3553", "#cd6884", "#ffdedc"],
				],
				body: [
					["#0d0a11", "#241d2c", "#453846", "#645a67", "#91818a", "#c5b9c1", "#fffcff"],
					["#180917", "#46122f", "#792244", "#a23f60", "#c76a83", "#f697ad", "#fff1f4"],
					["#211429", "#836774", "#d4c0bf", "#fef6f3", "#fffaf8", "#ffffff", "#ffffff"],
					["#230b15", "#550e22", "#8c0f26", "#b92934", "#e54f51", "#ff8b7d", "#fff1ed"],
					["#2a1325", "#823323", "#c16c29", "#f4af48", "#ffd578", "#fff4ae", "#ffffff"],
				],
				etc: [
					["#210713", "#530620", "#920817", "#c10417", "#ee3548", "#ff8187", "#ffe7df"],
					["#0e0b26", "#22154d", "#382787", "#574fb9", "#9285ed", "#c1bbff", "#f6f5ff"],
					["#311322", "#943d24", "#d58434", "#fccf54", "#ffe48b", "#fff8c8", "#fffffa"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.373,
				width: 0.047,
			},
			nose: {
				y: 0.3365,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.036,
				width: 0.063,
				y: 0.287,
			},
			areEyesOnTop: true,
			reuseBase: true,
			masks: {
				hair: [
					{levels: [0, 80, 128, 171, 195, 219, 255]},
					{levels: [0, 81, 140, 175, 196, 218, 255]},
					{levels: [0, 46, 79, 113, 148, 196, 255]},
				],
				body: [
					{levels: [0, 35, 62, 90, 112, 165, 255]},
					{levels: [0, 59, 100, 149, 175, 211, 255]},
					{levels: [0, 38, 79, 112, 140, 177, 255]},
				],
				etc: [
					{levels: [0, 52, 88, 122, 173, 214, 255]},
					{levels: [0, 68, 108, 129, 154, 188, 255]},
					{levels: [0, 87, 133, 175, 210, 235, 255]},
				],
			},
		},
	},

	watame: {
		enabled: true,
		name: {
			last: "tsunomaki",
			first: "watame",
			lastBefore: "tsuno",
			lastAfter: "maki",
			firstBefore: "wata",
			firstAfter: "tame",
		},
		first: {
			mouth: {
				x: 0.5070422535211268,
				y: 0.6071428571428571,
				width: 0.971830985915493,
				hasSub: true,
			},
			nose: {
				x: 0.5,
				y: 0.7857142857142857,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.09671532846715329,
				xRight: 0.9142335766423357,
				y: 0.6009389671361502,
			},
			palettes: {
				hair: [["#2e2012", "#8a6f42", "#dcca94", "#fbf1bf", "#fef7d2", "#fffce8", "#ffffff"]],
				body: [
					["#1d1518", "#7b6a70", "#c6bac4", "#f4eff0", "#fffbfa", "#ffffff", "#ffffff"],
					["#060405", "#191514", "#2f2a28", "#453d3b", "#6b5f5e", "#a2989a", "#fbf6f4"],
					["#221814", "#86736a", "#cdc0b8", "#f6f0ec", "#fffdfb", "#ffffff", "#ffffff"],
				],
				etc: [
					["#160104", "#4f0a0e", "#8a1519", "#c02a2e", "#e2504b", "#ff9482", "#fff0e8"],
					["#2a0f10", "#7a3936", "#c9747a", "#fb9c98", "#ffb9b2", "#ffd9d3", "#fff8f4"],
					["#0b0806", "#27221b", "#453f35", "#645d51", "#8d8475", "#cfc6a8", "#fffbea"],
					["#2b1a14", "#7d6154", "#c4ab9a", "#f1e1d4", "#fbf1e6", "#fffaf0", "#ffffff"],
					["#1d0f08", "#5e4526", "#a8935a", "#e3d595", "#f7efc0", "#fffce0", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.4588,
			mouth: {
				y: 0.496,
				width: 0.055,
			},
			nose: {
				y: 0.434,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0462,
				width: 0.078,
				y: 0.3908,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	towa: {
		enabled: true,
		name: {
			last: "tokoyami",
			first: "towa",
			lastBefore: "toko",
			lastAfter: "yami",
			firstBefore: "to",
			firstAfter: "wa",
		},
		first: {
			mouth: {
				x: 0.4954128440366973,
				y: 0.36363636363636365,
				width: 0.981651376146789,
				hasSub: true,
			},
			nose: {
				x: 0.92,
				y: 0.5405405405405406,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1554054054054054,
				xRight: 0.9054054054054054,
				y: 0.5069124423963134,
			},
			palettes: {
				hair: [
					["#170f28", "#49305c", "#785693", "#a482bd", "#c89cdb", "#edc9f8", "#fffaff"],
					["#26102c", "#803366", "#d967a4", "#fa95c9", "#ffb5d8", "#ffdeea", "#fffaff"],
				],
				body: [
					["#141022", "#534a64", "#b3a8bb", "#f1efef", "#faf8fc", "#ffffff", "#ffffff"],
					["#090711", "#1a1622", "#2c2834", "#393541", "#504a5d", "#857d93", "#eeeafa"],
					["#200e25", "#6a2349", "#b63671", "#e54c8c", "#ff79ab", "#ffb6d6", "#fff3fa"],
				],
				etc: [
					["#200e25", "#6a2349", "#b63671", "#e54c8c", "#ff79ab", "#ffb6d6", "#fff3fa"],
					["#181923", "#535724", "#adbf32", "#dbf03f", "#edff71", "#f7ffae", "#ffffed"],
				],
			},
		},
		second: {
			faceCenterX: 0.48395,
			rotation: -2.25,
			mouth: {
				y: 0.48333,
				width: 0.03934,
			},
			nose: {
				y: 0.43696,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0454,
				width: 0.08173,
				y: 0.37531,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.35}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	luna: {
		enabled: true,
		name: {
			last: "himemori",
			first: "luna",
			lastBefore: "hime",
			lastAfter: "mori",
			firstBefore: "lu",
			firstAfter: "na",
		},
		first: {
			eyes: {
				areDifferent: true,
				xLeft: 0.0183,
				xRight: 0.9764,
				y: 0.5648,
			},
			nose: {
				x: 0.6,
				y: 0.45,
				hasSub: true,
			},
			mouth: {
				x: 0.5062,
				y: 0.5,
				width: 0.875,
				hasSub: true,
			},
			palettes: {
				hair: [
					["#1c0a1a", "#672f5c", "#bb74ae", "#f19dce", "#fdb8dc", "#fdd9ea", "#fff6fa"],
					["#150f22", "#443356", "#7f71a0", "#a9a8dc", "#bdcaf0", "#dde4fb", "#fafcff"],
				],
				body: [
					["#1f0b18", "#5c2a48", "#a5708f", "#ecbfe0", "#ffdcef", "#fff0f8", "#ffffff"],
					["#150e1c", "#463450", "#7f7596", "#b8bddf", "#ebe8f6", "#fdfafd", "#ffffff"],
					["#240410", "#6a1636", "#9c3560", "#c4538c", "#dd74ac", "#f0a8cc", "#fff0f6"],
				],
				etc: [
					["#280a1c", "#6a1c40", "#ae4470", "#f3769e", "#fd9ab4", "#ffd3e2", "#fffafc"],
					["#2a0d10", "#6e3026", "#b0684a", "#eda273", "#fcd98a", "#fff0b8", "#fffdf2"],
					["#151028", "#40305a", "#756a9e", "#a79cd6", "#d3c9ee", "#f6f2fc", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.499,
			mouth: {
				y: 0.555,
				width: 0.0555,
			},
			nose: {
				y: 0.508,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.047,
				width: 0.069,
				y: 0.4635,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	botan: {
		enabled: true,
		name: {
			last: "shishiro",
			first: "botan",
			lastBefore: "shishi",
			lastAfter: "shiro",
			firstBefore: "bo",
			firstAfter: "tan",
		},
		first: {
			mouth: {
				x: 0.5081967213114754,
				y: 0.6521739130434783,
				width: 1.22,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.9122807017543859,
				y: 0.8571428571428571,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.17614678899082567,
				xRight: 0.9798165137614678,
				y: 0.3864474576271188,
			},
			palettes: {
				hair: [["#271c24", "#634d58", "#ac9496", "#e6dedc", "#f2eae8", "#fff7f6", "#ffffff"]],
				body: [
					["#080710", "#1a1721", "#272432", "#393745", "#56505b", "#99868a", "#f7edef"],
					["#342531", "#736c7b", "#c4b8b2", "#efece7", "#faf5ef", "#fffcfa", "#ffffff"],
					["#050408", "#120e14", "#1e191f", "#302832", "#473941", "#80727c", "#ede1dc"],
				],
				etc: [
					["#2a1416", "#643831", "#af7746", "#dfba77", "#f7da94", "#fff2c4", "#fffef9"],
					["#080710", "#1a1721", "#272432", "#393745", "#56505b", "#99868a", "#f7edef"],
				],
			},
		},
		second: {
			faceCenterX: 0.511,
			mouth: {
				y: 0.427,
				width: 0.0374,
			},
			nose: {
				y: 0.394,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.034,
				width: 0.071,
				y: 0.33,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.42}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	polka: {
		enabled: true,
		name: {
			last: "omaru",
			first: "polka",
			lastBefore: "o",
			lastAfter: "maru",
			firstBefore: "pol",
			firstAfter: "ka",
		},
		first: {
			mouth: {
				x: 0.49586776859504134,
				y: 0.46153846153846156,
				width: 0.8429712396694216,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5242718446601942,
				y: 0.574468085106383,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: true,
				xLeft: 0.02973531598513012,
				xRight: 0.9776940520446096,
				y: 0.40408163265306135,
			},
			palettes: {
				hair: [
					["#382127", "#895333", "#cea479", "#f2d7b3", "#ffebc9", "#fff8e4", "#ffffff"],
					["#461632", "#942359", "#d13b87", "#ed80bb", "#f999ce", "#ffb9e6", "#fffbff"],
					["#080713", "#171322", "#231c2c", "#393241", "#665564", "#b09899", "#f4e7e8"],
				],
				body: [
					["#210614", "#500711", "#8a0a17", "#bf1830", "#e94451", "#ff8988", "#ffeadb"],
					["#061227", "#0c2757", "#1458a2", "#278cde", "#61b9f1", "#abdfff", "#f7fcff"],
					["#05030a", "#11101b", "#1c1826", "#2c2632", "#514853", "#988580", "#fff4ec"],
				],
				etc: [
					["#361218", "#754127", "#b98627", "#e4bd58", "#fde78e", "#fff9cd", "#ffffff"],
					["#270921", "#721137", "#b41255", "#ea2671", "#f962aa", "#ffaace", "#fff8fe"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.642,
				width: 0.053,
			},
			nose: {
				y: 0.59,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.036,
				width: 0.083,
				y: 0.546,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.58},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.65},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.6},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.86},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.55},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.7},
				],
			},
		},
	},

	nene: {
		enabled: true,
		name: {
			last: "momosuzu",
			first: "nene",
			lastBefore: "momo",
			lastAfter: "suzu",
			firstBefore: "ne",
			firstAfter: "ne",
		},
		first: {
			mouth: {
				x: 0.4934210526315789,
				y: 0.4791666666666667,
				width: 0.9078947368421053,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5203,
				y: 0.8353,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.084788,
				xRight: 0.924402,
				y: 0.585106,
			},
			palettes: {
				hair: [
					["#401921", "#96553c", "#d69a6f", "#ffe3a1", "#fff1bd", "#fffade", "#ffffff"],
					["#401326", "#9a374c", "#d4617d", "#ff97b1", "#ffb2be", "#ffd6da", "#ffffff"],
				],
				body: [
					["#38110d", "#843116", "#d95c16", "#ff9326", "#ffaf40", "#ffd789", "#ffffff"],
					["#401f1c", "#8f675e", "#ddbeb5", "#f8eeeb", "#fff8f5", "#fffefd", "#ffffff"],
					["#13080a", "#311c18", "#4d3025", "#674939", "#916047", "#be8c61", "#ffeac3"],
				],
				etc: [
					["#471815", "#955025", "#d79830", "#ffda58", "#ffeb8c", "#fff9c6", "#ffffff"],
					["#5b1735", "#c94867", "#f7889a", "#ffc4cb", "#ffdfeb", "#fff4fa", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.502,
			mouth: {
				y: 0.386,
				width: 0.046,
			},
			nose: {
				y: 0.353,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.039,
				width: 0.071,
				y: 0.298,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.68},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.7},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.66},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.53},
				],
			},
		},
	},

	lamy: {
		enabled: true,
		name: {
			last: "yukihana",
			first: "lamy",
			lastBefore: "yuki",
			lastAfter: "hana",
			firstBefore: "la",
			firstAfter: "my",
		},
		first: {
			mouth: {
				x: 0.4794520547945205,
				y: 0.5454545454545454,
				width: 0.9830136986301371,
				hasSub: true,
			},
			nose: {
				x: 0.36,
				y: 0.7097142857142857,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.09,
				xRight: 0.84,
				y: 0.48125,
			},
			palettes: {
				hair: [
					["#17203a", "#394971", "#6e90ba", "#a9d6f7", "#cbeaff", "#ebfaff", "#ffffff"],
					["#1b2544", "#405479", "#7aa7c8", "#bde6f3", "#d6f3f6", "#f9fce3", "#ffffff"],
				],
				body: [
					["#081635", "#10376e", "#205ea2", "#559cdd", "#80c6f5", "#c3ecff", "#f8feff"],
					["#302131", "#77647a", "#bcaec1", "#f1e5df", "#fcf5ec", "#fffbf4", "#ffffff"],
					["#070715", "#151727", "#252938", "#393d4a", "#56586b", "#8b91ad", "#efeef9"],
				],
				etc: [
					["#361218", "#754127", "#b98627", "#e4bd58", "#fde78e", "#fff9cd", "#ffffff"],
					["#03192f", "#083c76", "#117eb2", "#33baf4", "#84e4ff", "#ccffff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.518,
			mouth: {
				y: 0.541,
				width: 0.04,
			},
			nose: {
				y: 0.501,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.036,
				width: 0.07,
				y: 0.454,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.65},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.6},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.86},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.7},
				],
			},
		},
	},

	laplus: {
		enabled: true,
		name: {
			last: "darknesss",
			first: "la+",
			lastBefore: "dark",
			lastAfter: "nesss",
			firstBefore: "la",
			firstAfter: "+",
			isFirstNameFirst: true,
		},
		first: {
			mouth: {
				x: 0.48,
				y: 0.3,
				width: 1.6,
				hasSub: true,
				hasAdd: false,
			},
			nose: {
				x: 0.4838709677419355,
				y: 0.8571428571428571,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.11,
				xRight: 0.89,
				y: 0.5064935064935064,
			},
			palettes: {
				hair: [
					["#211a38", "#68577a", "#b6a7c3", "#e5dbed", "#f6effc", "#fdfbff", "#ffffff"],
					["#21142f", "#422f72", "#7257a5", "#946ac9", "#b794e2", "#e1b5ff", "#fff8ff"],
				],
				body: [
					["#0c0819", "#21172d", "#352842", "#473754", "#624e70", "#947ead", "#f1e2ff"],
					["#211137", "#3c2367", "#734ca7", "#a46cda", "#be87ed", "#dcb2ff", "#ffffff"],
					["#300e18", "#8c4026", "#d8843f", "#ffc76b", "#ffe199", "#fff4d3", "#ffffff"],
				],
				etc: [
					["#070410", "#140e23", "#201730", "#30253e", "#49405d", "#8c809f", "#f4eefa"],
					["#140d32", "#271855", "#50308f", "#8248c5", "#a775de", "#cdb0ef", "#fffaff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.566,
				width: 0.038,
			},
			nose: {
				y: 0.531,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.036,
				width: 0.061,
				y: 0.488,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.68},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.95},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.77},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.91},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.85},
				],
			},
		},
	},

	lui: {
		enabled: true,
		name: {
			last: "takane",
			first: "lui",
			lastBefore: "taka",
			lastAfter: "kane",
			firstBefore: "lu",
			firstAfter: "ui",
		},
		first: {
			mouth: {
				x: 0.49645390070921985,
				y: 0.4473684210526316,
				width: 0.9078014184397163,
				hasSub: true,
				hasAdd: false,
			},
			nose: {
				x: 0.525,
				y: 0.725,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.22,
				xRight: 0.92,
				y: 0.5357142857142857,
			},
			palettes: {
				hair: [
					["#301820", "#672c32", "#a45155", "#d48888", "#ed9d9a", "#ffc2ba", "#fffafa"],
					["#3c1d23", "#7d4344", "#b87377", "#e8adac", "#facfce", "#fff0ee", "#ffffff"],
				],
				body: [
					["#0f0b12", "#29111f", "#48142d", "#70143d", "#961f55", "#d14e7d", "#f6b6d2"],
					["#211a23", "#594957", "#9a8b97", "#d9cfd3", "#f1ebef", "#faf6f9", "#ffffff"],
					["#040508", "#100d13", "#1e1c24", "#322f39", "#4d4a57", "#8b8791", "#faf9ff"],
					["#370d1d", "#700f2a", "#9f1d3d", "#c5284a", "#f33860", "#ff8e9d", "#fff1ef"],
				],
				etc: [
					["#301720", "#5e3620", "#a5693a", "#d69e58", "#f2c56c", "#ffe59a", "#fff8e4"],
					["#111016", "#3a3944", "#6f6874", "#aba6a9", "#d4ced2", "#efeef2", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.426,
				width: 0.062,
			},
			nose: {
				y: 0.368,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.043,
				width: 0.078,
				y: 0.314,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.94},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.82},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	koyori: {
		enabled: true,
		name: {
			last: "hakui",
			first: "koyori",
			lastBefore: "haku",
			lastAfter: "kui",
			firstBefore: "koyo",
			firstAfter: "yori",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.4706,
				width: 1.0933,
				hasSub: true,
				hasAdd: false,
			},
			nose: {
				x: 0.3714,
				y: 0.4516,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1875,
				xRight: 0.9479,
				y: 0.5571,
			},
			palettes: {
				hair: [
					["#4f1d2d", "#98596f", "#d796ac", "#f5bfcf", "#fcd5e0", "#ffe8ee", "#fffaf9"],
					["#45121c", "#8f3446", "#c95a6b", "#ec7c88", "#f5a1a9", "#fccbd0", "#fff1f0"],
				],
				body: [
					["#3a1026", "#7a3a5c", "#b56a93", "#e9a9cc", "#f9c3dc", "#ffd9ea", "#fff3f8"],
					["#3b3036", "#85757d", "#bfb0b8", "#e9dfe5", "#f8f1f4", "#fefafb", "#ffffff"],
					["#070102", "#1c0f0d", "#342025", "#533a40", "#74555d", "#a98d94", "#f1e6e8"],
				],
				etc: [
					["#082a37", "#1f4a5e", "#4f8ea3", "#86d8e6", "#adf8fd", "#d6ffff", "#ffffff"],
					["#130806", "#5b3117", "#ae7641", "#f3bb73", "#fddb93", "#fdeebd", "#fffbed"],
					["#37000a", "#881329", "#c94f5c", "#eb787d", "#f5a0a8", "#fbcdd6", "#fff3f6"],
					["#150043", "#4a2380", "#8a5cc4", "#c9a6fd", "#e3c6fe", "#fbe0ff", "#fff8ff"],
				],
			},
		},
		second: {
			faceCenterX: 0.492,
			mouth: {
				y: 0.5405,
				width: 0.042,
			},
			nose: {
				y: 0.4905,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0495,
				width: 0.073,
				y: 0.437,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	chloe: {
		enabled: true,
		name: {
			last: "sakamata",
			first: "chloe",
			lastBefore: "saka",
			lastAfter: "mata",
			firstBefore: "chlo",
			firstAfter: "loe",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.14,
				xRight: 0.915,
				y: 0.6,
			},
			nose: {
				x: 0.509090909090909,
				y: 0.7901234567901234,
				hasSub: true,
				hasAdd: false,
			},
			mouth: {
				x: 0.52,
				y: 0.34615384615384615,
				width: 1.8,
				hasSub: true,
				hasAdd: true,
			},
			palettes: {
				hair: [
					["#0a080c", "#3c3338", "#877880", "#d4c8c8", "#e6dddc", "#f8f2f2", "#ffffff"],
					["#030104", "#19161a", "#2e282d", "#4d4349", "#776970", "#b0a7ab", "#fbf7f6"],
				],
				body: [
					["#030305", "#141317", "#29272c", "#403e43", "#686568", "#b5adae", "#fffdfa"],
					["#1b0308", "#560e17", "#a1292e", "#d23b39", "#ee5249", "#ff9487", "#fff4eb"],
					["#20191c", "#544a50", "#9f8c8a", "#dfcfc6", "#f8ede7", "#fffaf6", "#ffffff"],
				],
				etc: [
					["#1b0308", "#560e17", "#a1292e", "#d23b39", "#ee5249", "#ff9487", "#fff4eb"],
					["#170d04", "#663606", "#af6e19", "#efb13b", "#ffda50", "#ffed97", "#ffffef"],
					["#0f0304", "#2a0909", "#581919", "#842327", "#cd3737", "#f38172", "#ffefe9"],
				],
			},
		},
		second: {
			faceCenterX: 0.502,
			mouth: {
				y: 0.428,
				width: 0.037,
			},
			nose: {
				y: 0.391,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.037,
				width: 0.067,
				y: 0.344,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.87,
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	iroha: {
		enabled: true,
		name: {
			last: "kazama",
			first: "iroha",
			lastBefore: "kaza",
			lastAfter: "zama",
			firstBefore: "iro",
			firstAfter: "ha",
		},
		first: {
			mouth: {
				x: 0.4838709677419355,
				y: 0.6,
				width: 0.946236559139785,
				hasSub: true,
				hasAdd: false,
			},
			nose: {
				x: 0.07142857142857142,
				y: 0.7692307692307693,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.125559,
				xRight: 0.920681,
				y: 0.544432,
			},
			palettes: {
				hair: [["#412527", "#855744", "#daa989", "#f7d9bb", "#ffedda", "#fff8ed", "#ffffff"]],
				body: [
					["#10202a", "#213e4d", "#498397", "#8ccedd", "#abe4ed", "#d0f2f6", "#ffffff"],
					["#473131", "#876356", "#d9b8a2", "#f2dfcf", "#feefdc", "#fffaf4", "#ffffff"],
					["#070608", "#171216", "#292023", "#433238", "#60585b", "#9aa7ad", "#faf4ef"],
					["#202638", "#536379", "#a7b6c3", "#dbe2e8", "#f0f3f6", "#fafcfc", "#ffffff"],
				],
				etc: [
					["#35211e", "#6a5038", "#a08c51", "#dbb969", "#f3d288", "#ffe4a7", "#fff7e2"],
					["#250c12", "#50101b", "#79202d", "#ae202b", "#ed5259", "#ff9491", "#ffe5d4"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.434,
				width: 0.044,
			},
			nose: {
				y: 0.394,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.036,
				width: 0.066,
				y: 0.342,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78}],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.92},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.74},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
				],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	mela: {
		enabled: true,
		name: {
			last: "achichi",
			first: "mela",
			lastBefore: "achi",
			lastAfter: "chi",
			firstBefore: "me",
			firstAfter: "la",
		},
		first: {
			mouth: {
				x: 0.49915,
				y: 0.48889,
				width: 0.96581,
				hasSub: false,
				hasCutout: true,
			},
			nose: {
				x: 0.48235,
				y: 0.90233,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.11735,
				xRight: 0.94643,
				y: 0.54745,
			},
			palettes: {
				hair: [
					["#0c0c3a", "#2f2f94", "#6260d2", "#8f93fb", "#a3b8ff", "#8fe6f8", "#e6f6ff"],
					["#04252f", "#1c6673", "#57b3b6", "#93e6e4", "#b4f7ec", "#d9fbee", "#fafffb"],
					["#07060f", "#211f33", "#37355a", "#4e4c80", "#76629a", "#a48bb8", "#e6dcf2"],
				],
				body: [
					["#07072a", "#2b2688", "#4a48c6", "#6b76f2", "#7f9bfd", "#a9c6ff", "#eef4ff"],
					["#05050d", "#14142a", "#26243f", "#393866", "#5a5990", "#9a9cc8", "#e6e8f8"],
					["#3a1040", "#7f3a92", "#b56fd2", "#d594fa", "#e3b2fd", "#f1d6ff", "#fff7ff"],
					["#1b2350", "#6f7cb8", "#a9b6ea", "#d3defd", "#e4ebff", "#f4f7ff", "#ffffff"],
				],
				etc: [
					["#1c1a5e", "#4844b8", "#6f6be6", "#8a87fb", "#9aa6ff", "#a9ccff", "#e8f6ff"],
					["#04213f", "#0f5f9f", "#35aede", "#74e6fb", "#a6fbf0", "#ccffe4", "#ffffff"],
					["#3a1604", "#8a4312", "#d68325", "#fdb446", "#ffcf6a", "#ffe6a0", "#fffae6"],
				],
			},
		},
		second: {
			faceCenterX: 0.4997,
			mouth: {
				y: 0.4997,
				width: 0.0565,
			},
			nose: {
				y: 0.4614,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04395,
				width: 0.08125,
				y: 0.406,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	sopia: {
		enabled: true,
		name: {
			last: "sorashina",
			first: "sopia",
			lastBefore: "sora",
			lastAfter: "shina",
			firstBefore: "so",
			firstAfter: "pia",
		},
		first: {
			mouth: {
				x: 0.4892,
				y: 0.57143,
				width: 0.97653,
				hasSub: true,
			},
			nose: {
				x: 0.49818,
				y: 0.87356,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.16455,
				xRight: 0.89545,
				y: 0.53264,
			},
			palettes: {
				hair: [
					["#17103a", "#393095", "#625ada", "#8a84fb", "#a19dff", "#abc9f9", "#e8f4ff"],
					["#3a2a08", "#8f7a10", "#d8c208", "#fdf30c", "#fdf75a", "#fdfba0", "#ffffe6"],
					["#0e2352", "#2f62a8", "#5fa5e4", "#8fcbfb", "#a5dcfc", "#c4ecfd", "#f0fbff"],
				],
				body: [
					["#2a2440", "#8a84b0", "#bdb6e2", "#ebe8f8", "#f6f3fc", "#fdfbfe", "#ffffff"],
					["#04142e", "#0a4f9c", "#06a0e0", "#02d8fb", "#3fe9fe", "#8ff3ff", "#e8feff"],
					["#382a06", "#8c7410", "#d9bf06", "#fef300", "#fef95c", "#fefca6", "#ffffe8"],
					["#0a0826", "#24246a", "#3e3c9c", "#6a66d6", "#8a8cf8", "#aab2ff", "#e8ecff"],
				],
				etc: [
					["#0a1c50", "#1a5fc0", "#12a4ec", "#22d3fb", "#6fe6fd", "#b0f4fe", "#ffffff"],
					["#43103e", "#9c3a86", "#de74c4", "#f9a4ec", "#fcc0f1", "#fdd9f4", "#ffffff"],
					["#3a2012", "#84562a", "#c58a3c", "#efc47a", "#f7d99c", "#fcebc4", "#fffaec"],
				],
			},
		},
		second: {
			faceCenterX: 0.50025,
			mouth: {
				y: 0.51775,
				width: 0.052,
			},
			nose: {
				y: 0.4775,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04875,
				width: 0.0725,
				y: 0.424,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	tsuzuri: {
		enabled: true,
		name: {
			last: "suzuna",
			first: "tsuzuri",
			lastBefore: "suzu",
			lastAfter: "zuna",
			firstBefore: "tsu",
			firstAfter: "zuri",
		},
		first: {
			mouth: {
				x: 0.50175,
				y: 0.512,
				width: 0.97076,
				hasCutout: true,
			},
			nose: {
				x: 0.51481,
				y: 0.90649,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.0578,
				xRight: 0.89884,
				y: 0.52941,
			},
			palettes: {
				hair: [
					["#2a1510", "#7a5a4c", "#bfa48f", "#eed9c2", "#f6e6d3", "#fbf1e2", "#fffdf8"],
					["#2b060b", "#70101c", "#a81f2b", "#cf3f42", "#de6460", "#f0968e", "#ffe6e0"],
					["#2c2324", "#8a7d7e", "#cfc6c6", "#f3eeec", "#faf7f5", "#fefdfc", "#ffffff"],
				],
				body: [
					["#1f0508", "#5c0d14", "#96141d", "#cc1f28", "#e03a3c", "#f26a58", "#ffd9cc"],
					["#2a1712", "#7d6657", "#bba590", "#e8d5bd", "#f2e4cf", "#f9f0e0", "#fffdf8"],
					["#0a0d17", "#18202f", "#25324a", "#354563", "#516385", "#8596b4", "#dbe3f0"],
					["#241f24", "#85808a", "#c6c3ca", "#f0eef0", "#f8f6f7", "#fdfcfd", "#ffffff"],
				],
				etc: [
					["#2a190b", "#6e5026", "#a98544", "#d3b668", "#e6d08c", "#f5e8b8", "#fffceb"],
					["#260408", "#6a0b14", "#a3131d", "#d81a20", "#ea4540", "#f78c7e", "#ffe2da"],
					["#2b0a26", "#7d2a63", "#c0488f", "#f070b4", "#f893c8", "#fcbfe0", "#fff0f9"],
					["#0a1c30", "#1c4d78", "#2f86b6", "#4cc0ee", "#82d6f6", "#bdebfb", "#f3fcff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5002,
			mouth: {
				y: 0.4737,
				width: 0.0415,
			},
			nose: {
				y: 0.4367,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04395,
				width: 0.07275,
				y: 0.3785,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	kyoko: {
		enabled: true,
		name: {
			last: "hyakuto",
			first: "kyoko",
			lastBefore: "hyaku",
			lastAfter: "kuto",
			firstBefore: "kyo",
			firstAfter: "yoko",
		},
		first: {
			mouth: {
				x: 0.49638,
				y: 0.42105,
				width: 0.86957,
				hasSub: true,
			},
			nose: {
				x: 0.45455,
				y: 0.45556,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.17628,
				xRight: 0.96464,
				y: 0.57407,
			},
			palettes: {
				hair: [
					["#2c0508", "#7a2414", "#c4541f", "#f58433", "#fba04c", "#ffc473", "#fff3b8"],
					["#2b0410", "#6f1a3c", "#a83a5e", "#d05a88", "#f07fa6", "#ffa5c2", "#ffe3ec"],
				],
				body: [
					["#060a1c", "#141f48", "#1f3a78", "#2458ac", "#3f82d6", "#8fb4ee", "#dce8fb"],
					["#0c2410", "#3f6410", "#7fa50f", "#aede14", "#cdf53c", "#e4ff7a", "#f8ffd8"],
					["#1c1a2c", "#625f7e", "#a6a6c8", "#dcdcf0", "#ebebf8", "#f7f7fd", "#ffffff"],
					["#050507", "#161517", "#2c2a2b", "#4a4644", "#6a6562", "#98948f", "#dedbd6"],
				],
				etc: [
					["#2c0d02", "#8a3a08", "#c86a14", "#eda02f", "#f5bf3e", "#f8ef52", "#fffff0"],
					["#1c1004", "#5c421a", "#a07c3c", "#d8b468", "#ecd08a", "#f9e9b6", "#fffdf0"],
					["#0e1c08", "#3f7414", "#7cc31c", "#c4ee26", "#f2ff34", "#f9ff8c", "#ffffe6"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.5015,
				width: 0.06,
			},
			nose: {
				y: 0.4723,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.03655,
				width: 0.07375,
				y: 0.40775,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	ao: {
		enabled: true,
		name: {
			last: "hiodoshi",
			first: "ao",
			lastBefore: "hio",
			lastAfter: "doshi",
			firstBefore: "ao",
			firstAfter: "ao",
		},
		first: {
			mouth: {
				x: 0.50427,
				y: 0.46667,
				width: 1.36752,
				hasSub: true,
			},
			nose: {
				x: 0.38889,
				y: 0.92258,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.06728,
				xRight: 0.88073,
				y: 0.46212,
			},
			palettes: {
				hair: [
					["#07090f", "#111a2b", "#1f2f49", "#31466a", "#50668a", "#7f98bd", "#e2ebf6"],
					["#06070d", "#121c33", "#1d3568", "#2f5db2", "#4079d8", "#72a6f2", "#dcebff"],
				],
				body: [
					["#0b0a0c", "#232326", "#46484f", "#6a6c75", "#8c8c92", "#aca7a8", "#e0dddc"],
					["#07080d", "#121e39", "#1e3364", "#2e4b8c", "#4367b3", "#6490e2", "#b5ccf9"],
					["#050609", "#0e1218", "#19212b", "#25303c", "#3b4754", "#616e7b", "#a8b3bd"],
				],
				etc: [
					["#140c06", "#4a3015", "#8a6430", "#c2963f", "#e6bf5c", "#f8dc84", "#fff7d0"],
					["#101214", "#3c4044", "#74787c", "#a9adb0", "#cdcfd0", "#e7e8e6", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.50025,
			mouth: {
				y: 0.3725,
				width: 0.04,
			},
			nose: {
				y: 0.33075,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.03525,
				width: 0.0665,
				y: 0.278,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	kanade: {
		enabled: true,
		name: {
			last: "otonose",
			first: "kanade",
			lastBefore: "oto",
			lastAfter: "nose",
			firstBefore: "kana",
			firstAfter: "nade",
		},
		first: {
			nose: {
				x: 0.38461538461538464,
				y: 0.765625,
				hasSub: true,
				hasAdd: false,
			},
			mouth: {
				x: 0.4864864864864865,
				y: 0.8,
				width: 0.9405405405405406,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.085,
				xRight: 0.93,
				y: 0.49387755102040815,
			},
			palettes: {
				hair: [
					["#382020", "#99534a", "#f5ac80", "#ffe5ae", "#fff1cc", "#fff9e2", "#fffef8"],
					["#51132c", "#bb4049", "#ef5d65", "#ff8981", "#ffae96", "#ffdebf", "#fff8e6"],
				],
				body: [
					["#29171a", "#987464", "#d2b29d", "#f0dfd4", "#f6eae2", "#fff7ed", "#ffffff"],
					["#150915", "#311a17", "#523122", "#774b39", "#976853", "#dfb692", "#fffce6"],
					["#241520", "#71626f", "#b9aabb", "#eae5ee", "#fbf8fa", "#fffefe", "#ffffff"],
				],
				etc: [
					["#250914", "#640d19", "#94101c", "#bc2534", "#d53a4c", "#ff8880", "#ffefe2"],
					["#2d1514", "#573229", "#936850", "#cca889", "#eed3a5", "#fff1d2", "#fffdf7"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.49375,
				width: 0.05390625,
			},
			nose: {
				y: 0.45,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04375,
				width: 0.07890625,
				y: 0.390625,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	ririka: {
		enabled: true,
		name: {
			last: "ichijou",
			first: "ririka",
			lastBefore: "ichi",
			lastAfter: "jou",
			firstBefore: "riri",
			firstAfter: "rika",
		},
		first: {
			mouth: {
				x: 0.49907,
				y: 0.36,
				width: 0.99065,
				hasSub: true,
				hasAdd: false,
				hasCutout: true,
			},
			nose: {
				x: 0.49412,
				y: 0.70833,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1804,
				xRight: 0.9373,
				y: 0.536,
			},
			palettes: {
				hair: [
					["#2c0b10", "#813037", "#c65c58", "#e67f78", "#f59c8e", "#fbc3ae", "#fff0e2"],
					["#2d0a18", "#7d2140", "#b03a5c", "#d8557f", "#ee8aa9", "#ffb8ce", "#ffeaf2"],
					["#33170c", "#8a5230", "#dca063", "#ffd499", "#ffe7b6", "#fff3d3", "#fffdf4"],
				],
				body: [
					["#2c1018", "#7c4450", "#c48189", "#e3adb4", "#f1cbd1", "#f9e3e8", "#fff9fb"],
					["#1d1a22", "#83869c", "#c3c8da", "#eceaf0", "#f7f2f3", "#fefbfb", "#ffffff"],
					["#1c1730", "#565083", "#8480b5", "#a9a3cf", "#c3c0ea", "#dcdcf8", "#f7f8ff"],
				],
				etc: [
					["#2a110a", "#7a3c22", "#b5693c", "#dfa15f", "#f3c78a", "#fbe6c0", "#fffaf0"],
					["#0c1424", "#273557", "#3f5f94", "#5b8fc4", "#8db8dc", "#c5dcec", "#f4faff"],
					["#060508", "#17161c", "#2b2a33", "#403e4a", "#5c5b69", "#85889a", "#dcdfe8"],
				],
			},
		},
		second: {
			faceCenterX: 0.5002,
			mouth: {
				y: 0.403,
				width: 0.053,
			},
			nose: {
				y: 0.37125,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04255,
				width: 0.06575,
				y: 0.315,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	raden: {
		enabled: true,
		name: {
			last: "juufuutei",
			first: "raden",
			lastBefore: "juufuu",
			lastAfter: "tei",
			firstBefore: "ra",
			firstAfter: "den",
		},
		first: {
			mouth: {
				x: 0.4977,
				y: 0.2923,
				width: 0.8958,
				hasSub: true,
			},
			nose: {
				x: 0.5769,
				y: 0.7233,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1102,
				xRight: 0.9038,
				y: 0.5624,
			},
			palettes: {
				hair: [
					["#070608", "#1b1719", "#302a30", "#463f48", "#6a6273", "#a09fbd", "#e4e8fb"],
					["#231715", "#6b5650", "#a8958c", "#d0bfb5", "#e2d5cd", "#efe7e1", "#fdfaf7"],
				],
				body: [
					["#0a0f0c", "#1c2a22", "#314639", "#4a6552", "#68836d", "#94ab97", "#d5e0d4"],
					["#060507", "#17151a", "#2a272f", "#3f3b47", "#5c5866", "#8a8795", "#d3d2de"],
					["#2b1109", "#6b301a", "#a5552f", "#cc7b4b", "#dd9766", "#edbb92", "#fde7d2"],
				],
				etc: [
					["#25060c", "#5e1426", "#92203d", "#b92f54", "#d04a6c", "#ea8fa5", "#fff0f4"],
					["#160a07", "#3b221c", "#5c3a31", "#7b5248", "#98705f", "#bb9a8a", "#e6d6cb"],
				],
			},
		},
		second: {
			faceCenterX: 0.4995,
			mouth: {
				y: 0.3518,
				width: 0.0515,
			},
			nose: {
				y: 0.3166,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0385,
				width: 0.062,
				y: 0.262,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	hajime: {
		enabled: true,
		name: {
			last: "todoroki",
			first: "hajime",
			lastBefore: "todo",
			lastAfter: "roki",
			firstBefore: "haji",
			firstAfter: "jime",
		},
		first: {
			mouth: {
				x: 0.4946,
				y: 0.5385,
				width: 1,
				hasSub: true,
				hasAdd: false,
			},
			nose: {
				x: 0.4444,
				y: 0.8166,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.172,
				xRight: 0.9247,
				y: 0.5204,
			},
			palettes: {
				hair: [
					["#2a1410", "#6b4a42", "#cbb0a2", "#f1dfd0", "#f8eadf", "#fdf2ea", "#fffcf8"],
					["#1b1132", "#4b3a72", "#8674b8", "#b5a2e2", "#cbbcf2", "#e0d6fb", "#faf6ff"],
				],
				body: [
					["#1e1638", "#544a80", "#9c92cc", "#c4bcf0", "#dad3f9", "#f0e6fc", "#fffaff"],
					["#221c30", "#5d5675", "#b3abd0", "#e6e1f3", "#f3effa", "#fbf8fe", "#ffffff"],
					["#34192c", "#7f5069", "#cf9dba", "#f7cbe3", "#fbdcec", "#fdeaf4", "#fffafd"],
				],
				etc: [
					["#1c0f33", "#4f3585", "#8765c4", "#b592ea", "#cdb1f6", "#e4d1fc", "#fbf6ff"],
					["#101a3c", "#35508c", "#7594cf", "#a9c6f2", "#c3daf9", "#dcebfd", "#fafdff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.3715,
				width: 0.0465,
			},
			nose: {
				y: 0.3306,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.07,
				y: 0.279,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	riona: {
		enabled: true,
		name: {
			last: "isaki",
			first: "riona",
			lastBefore: "isa",
			lastAfter: "saki",
			firstBefore: "rio",
			firstAfter: "ona",
		},
		first: {
			mouth: {
				x: 0.49111,
				y: 0.48276,
				width: 0.77037,
				hasSub: true,
				hasAdd: false,
				hasCutout: true,
			},
			nose: {
				x: 0.54167,
				y: 0.50909,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.13143,
				xRight: 0.87429,
				y: 0.58268,
			},
			palettes: {
				hair: [
					["#1d181d", "#5f5a66", "#8f8a93", "#b9b1b4", "#d3cac9", "#ebe4e2", "#fffdfb"],
					["#12101d", "#33304a", "#5a5777", "#7a799f", "#9897bd", "#b9bbd6", "#e9ecf8"],
				],
				body: [
					["#060507", "#1c181c", "#332d33", "#4a424a", "#665d67", "#918893", "#d8d1d9"],
					["#1e0614", "#520f34", "#8e1a55", "#c72c78", "#e3559a", "#f294c1", "#ffeaf4"],
					["#1c1a22", "#8a8797", "#c5c2cf", "#efecf1", "#f7f5f8", "#fdfcfd", "#ffffff"],
				],
				etc: [
					["#1c030b", "#560a22", "#970f38", "#d41c50", "#ec4b7a", "#f893b0", "#ffeaf0"],
					["#1d1610", "#54442f", "#8f7a55", "#bba475", "#d3c194", "#e9dcb9", "#fdf8e8"],
					["#050406", "#19171b", "#302e33", "#4b494f", "#77757b", "#b1afb3", "#f0eff0"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.621,
				width: 0.052,
			},
			nose: {
				y: 0.5843,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.032,
				width: 0.065,
				y: 0.5415,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	niko: {
		enabled: true,
		name: {
			last: "koganei",
			first: "niko",
			lastBefore: "koga",
			lastAfter: "nei",
			firstBefore: "ni",
			firstAfter: "ko",
		},
		first: {
			mouth: {
				x: 0.49756,
				y: 0.47333,
				width: 0.97561,
				hasSub: true,
			},
			nose: {
				x: 0.45714,
				y: 0.80484,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.13673,
				xRight: 0.90473,
				y: 0.57746,
			},
			palettes: {
				hair: [
					["#2a1a12", "#7d5c42", "#c9a57c", "#f3dfb6", "#faecca", "#fdf5de", "#fffdf4"],
					["#070405", "#1b1413", "#302624", "#453a37", "#6b5d59", "#a0928f", "#e2dad8"],
				],
				body: [
					["#0a090c", "#2b2a31", "#47464f", "#63626d", "#83818c", "#adabb4", "#eceaf0"],
					["#2a0d04", "#7d330d", "#cc5f16", "#f98a2c", "#fdab4e", "#fecd8a", "#fff1d8"],
					["#020203", "#0b0b0d", "#161519", "#232228", "#3b3a44", "#6b6a77", "#cfced8"],
				],
				etc: [
					["#1b0d08", "#6e3721", "#c06d49", "#f59f77", "#fcb896", "#fed5bf", "#fff4ec"],
					["#0e2a22", "#3f7463", "#76b39c", "#a6dcc4", "#c1ebd8", "#dcf6ea", "#fafffd"],
					["#121116", "#46444f", "#85838f", "#bfbdc8", "#d6d5df", "#ebeaf1", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.49985,
			mouth: {
				y: 0.3793,
				width: 0.05,
			},
			nose: {
				y: 0.3452,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.03685,
				width: 0.066,
				y: 0.2815,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						palette: ["#050102", "#24140e", "#42322a", "#69584d", "#968574", "#c5b8a1", "#fcf4d9"],
					},
				],
			},
		},
	},

	su: {
		enabled: true,
		name: {
			last: "mizumiya",
			first: "su",
			lastBefore: "mizu",
			lastAfter: "miya",
			firstBefore: "su",
			firstAfter: "su",
		},
		first: {
			mouth: {
				x: 0.47857,
				y: 0.53571,
				width: 1.0,
				hasSub: false,
				hasAdd: false,
				hasCutout: true,
			},
			nose: {
				x: 0.42941,
				y: 0.9,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.12644,
				xRight: 0.97126,
				y: 0.57714,
			},
			palettes: {
				hair: [
					["#10202f", "#3d6680", "#7fb2cc", "#b9e0ee", "#d3eef6", "#e8f8fb", "#fbffff"],
					["#2a1436", "#7a4a8a", "#c486cc", "#efaeee", "#f7c9f5", "#fbdff9", "#fff6ff"],
				],
				body: [
					["#0f2c3a", "#3f7f97", "#74bfd6", "#a6eefb", "#bdf5fd", "#d6fbff", "#f6ffff"],
					["#23242b", "#858b9b", "#bfc6d3", "#eceef3", "#f7f7fa", "#fcfcfd", "#ffffff"],
					["#060608", "#17181d", "#2a2b32", "#3f4149", "#5c5e68", "#888b96", "#d6d8e0"],
				],
				etc: [
					["#060f22", "#1d3f74", "#3f78bd", "#73b2e8", "#98cdf3", "#c3e4fa", "#f5fbff"],
					["#2e2208", "#7d6322", "#c2a13c", "#eed769", "#f7e68a", "#fbf1b5", "#fffdee"],
					["#0a2630", "#1f7287", "#3db4cc", "#6de3f3", "#94eef8", "#c2f7fc", "#f5ffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.49675,
			mouth: {
				y: 0.57175,
				width: 0.035,
			},
			nose: {
				y: 0.541,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.04725,
				width: 0.0735,
				y: 0.486,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.7},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	chihaya: {
		enabled: true,
		name: {
			last: "rindo",
			first: "chihaya",
			lastBefore: "rin",
			lastAfter: "do",
			firstBefore: "chiha",
			firstAfter: "haya",
		},
		first: {
			mouth: {
				x: 0.4978,
				y: 0.4643,
				width: 0.9784,
				hasCutout: true,
			},
			nose: {
				x: 0.875,
				y: 0.59,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1521,
				xRight: 0.8994,
				y: 0.482,
			},
			palettes: {
				hair: [
					["#08070b", "#1b1c24", "#2f343f", "#454f5b", "#62717d", "#8ba2ad", "#d3e4ea"],
					["#06343d", "#0b626b", "#1c969c", "#3cc5ca", "#6fdfe0", "#a5f1ee", "#eefffc"],
					["#3a3742", "#8f8b99", "#c9c6cf", "#f0eef2", "#f8f7fa", "#fdfdfe", "#ffffff"],
				],
				body: [
					["#06343d", "#0b626b", "#1a959b", "#38c4c8", "#64d9db", "#9beeeb", "#eafffc"],
					["#070608", "#19181b", "#2a292c", "#3e3c3f", "#5b595c", "#8b898c", "#d8d7da"],
					["#3a3742", "#8f8b99", "#c9c6cf", "#f0eef2", "#f8f7fa", "#fdfdfe", "#ffffff"],
					["#241731", "#583f6f", "#8c6ba6", "#bb96cf", "#cfb0de", "#e4cfee", "#fbf5ff"],
				],
				etc: [
					["#241731", "#583f6f", "#8c6ba6", "#bb96cf", "#cfb0de", "#e4cfee", "#fbf5ff"],
					["#1d1c20", "#5a595e", "#8d8c91", "#b9b8bd", "#d2d1d6", "#e8e8eb", "#ffffff"],
					["#2b060c", "#6d1420", "#a92937", "#d64653", "#e6747d", "#f3abb0", "#fff0f1"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.43,
				width: 0.0565,
			},
			nose: {
				y: 0.3865,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0447,
				width: 0.0665,
				y: 0.3375,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	vivi: {
		enabled: true,
		name: {
			last: "kikirara",
			first: "vivi",
			lastBefore: "kiki",
			lastAfter: "rara",
			firstBefore: "vi",
			firstAfter: "vi",
		},
		first: {
			mouth: {
				x: 0.5042,
				y: 0.5,
				width: 0.95798,
				hasSub: true,
				hasCutout: true,
			},
			nose: {
				x: 0.5,
				y: 0.90227,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.20833,
				xRight: 0.91667,
				y: 0.60131,
			},
			palettes: {
				hair: [
					["#35060f", "#8c1f3f", "#d64a72", "#fb84a8", "#ff9fb9", "#ffc4d6", "#fff2f7"],
					["#150a34", "#46278c", "#7c51c9", "#b18cf0", "#c9a8fc", "#d2c8ff", "#eff5ff"],
				],
				body: [
					["#170a2b", "#38206a", "#5f38a8", "#8a5cd8", "#a981ea", "#cbaef8", "#f1e8ff"],
					["#060507", "#18171b", "#2c2b30", "#434248", "#64646c", "#93949e", "#dcdde4"],
					["#2b231d", "#857869", "#c5b9a5", "#f3ead9", "#fbf5e8", "#fffcf3", "#ffffff"],
				],
				etc: [
					["#12063a", "#34168c", "#5a2ed0", "#8350f0", "#a37cf8", "#cbb4ff", "#f5efff"],
					["#3d0630", "#92155f", "#d42f92", "#f75cc0", "#ff86cf", "#ffb7dd", "#fff0f8"],
					["#0c0709", "#2a1d24", "#45323c", "#6b4d58", "#8c6c79", "#c3a9b6", "#f6e6f2"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.5585,
				width: 0.057,
			},
			nose: {
				y: 0.5224,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0445,
				width: 0.0765,
				y: 0.47,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	risu: {
		enabled: true,
		name: {
			last: "ayunda",
			first: "risu",
			lastBefore: "ayu",
			lastAfter: "unda",
			firstBefore: "ri",
			firstAfter: "su",
		},
		first: {
			nose: {
				x: 0.5238095238095238,
				y: 0.5925925925925926,
				hasSub: true,
				hasAdd: false,
			},
			mouth: {
				x: 0.5357142857142857,
				y: 0.4375,
				width: 0.9107142857142857,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.0551,
				xRight: 0.9774,
				y: 0.504,
			},
			palettes: {
				hair: [
					["#28131b", "#603a33", "#97614a", "#c38f75", "#e3b294", "#f7cea5", "#fff6de"],
					["#3b1b1a", "#885042", "#bc8b72", "#dca887", "#efd4b1", "#fff3de", "#fff9ef"],
				],
				body: [
					["#46162e", "#903f59", "#d17d8d", "#eea9b2", "#fac8c8", "#ffdbd0", "#fff5ee"],
					["#4a2d37", "#8f6462", "#c8a9a4", "#ecd6c7", "#f8ebdc", "#fff6e9", "#ffffff"],
				],
				etc: [
					["#3d1328", "#722037", "#a12e49", "#c63554", "#e75d71", "#ff9dac", "#fffafa"],
					["#23251b", "#31562c", "#618437", "#97a842", "#c4c750", "#e1dc84", "#fffddd"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.384,
				width: 0.051,
			},
			nose: {
				y: 0.346,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.068,
				y: 0.296,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.84}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.93},
				],
			},
		},
	},

	moona: {
		enabled: true,
		name: {
			last: "hoshinova",
			first: "moona",
			lastBefore: "hoshi",
			lastAfter: "nova",
			firstBefore: "moo",
			firstAfter: "na",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.3333333333333333,
				width: 1.7,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5,
				y: 0.6777777777777778,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.15,
				xRight: 0.8339622641509434,
				y: 0.5194805194805194,
			},
			palettes: {
				hair: [
					["#201532", "#423263", "#725797", "#a894d8", "#c0ade6", "#e1d7f8", "#ffffff"],
					["#211433", "#3e2d5a", "#624987", "#816bc1", "#aa95cc", "#efd58c", "#ffffff"],
				],
				body: [
					["#0d0a12", "#1c191b", "#2d2b2c", "#403d39", "#5c5753", "#968b8a", "#f6f1ff"],
					["#251e39", "#5d537d", "#a898bf", "#e3d8ef", "#f2ecfc", "#fcfaff", "#ffffff"],
					["#091733", "#163566", "#2a5185", "#458dc0", "#61b9fa", "#9adffb", "#f2fdff"],
				],
				etc: [
					["#29151b", "#542d2a", "#82533c", "#ba835b", "#e6b07f", "#ffdea0", "#fffde8"],
					["#071931", "#15417c", "#237bb1", "#3fb9de", "#5be5f1", "#b5faff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.561,
				width: 0.0516,
			},
			nose: {
				y: 0.498,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.059,
				width: 0.102,
				y: 0.443,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.92},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.92},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.72},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.95},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.94},
				],
			},
		},
	},

	iofi: {
		enabled: true,
		name: {
			last: "airani",
			first: "iofifteen",
			lastBefore: "aira",
			lastAfter: "rani",
			firstBefore: "iofi",
			firstAfter: "fifteen",
		},
		first: {
			mouth: {
				x: 0.4956521739130435,
				y: 0.6190476190476191,
				width: 0.9739130434782609,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5789473684210527,
				y: 0.6923076923076923,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: true,
				xLeft: 0.13,
				xRight: 0.9,
				y: 0.5328467153284672,
			},
			palettes: {
				hair: [
					["#371a21", "#825759", "#c3989a", "#e9cecd", "#f8e6e5", "#fff4f1", "#fffefd"],
					["#3e2138", "#894864", "#d17d98", "#ff9fbc", "#b4d9f4", "#bdfaf8", "#f6ffff"],
				],
				body: [
					["#040819", "#121b33", "#1f2c48", "#344567", "#576688", "#98a9cc", "#fdfdff"],
					["#211a23", "#83717e", "#c5a5a9", "#eddcdc", "#faf4ef", "#fffdf7", "#ffffff"],
				],
				etc: [
					["#301720", "#882537", "#d75577", "#f68da2", "#ffafc5", "#ffdceb", "#fffffe"],
					["#0f121f", "#15213b", "#62773a", "#b8d949", "#dcef6c", "#fffeb0", "#fffffd"],
					["#111016", "#3a5778", "#759bd4", "#addcfe", "#d3f0ff", "#ebffff", "#ffffff"],
					["#5e3a32", "#965331", "#c0893e", "#edc75d", "#ffeb93", "#fffbc2", "#fffff0"],
					["#111016", "#3a3944", "#6f6874", "#aba6a9", "#d4ced2", "#efeef2", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.508,
				width: 0.056,
			},
			nose: {
				y: 0.463,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.046,
				width: 0.077,
				y: 0.419,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.84},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	ollie: {
		enabled: true,
		name: {
			last: "kureiji",
			first: "ollie",
			lastBefore: "kurei",
			lastAfter: "reiji",
			firstBefore: "olli",
			firstAfter: "llie",
		},
		first: {
			mouth: {
				x: 0.4976303317535545,
				y: 0.42051282051282046,
				width: 0.7232227488151658,
				hasCutout: true,
			},
			nose: {
				x: 0.4523809523809524,
				y: 0.8909090909090909,
				hasSub: true,
			},
			eyes: {
				areDifferent: true,
				xLeft: 0.22,
				xRight: 0.93,
				y: 0.5418994413407822,
			},
			palettes: {
				hair: [
					["#14030a", "#2e0510", "#570715", "#c2112c", "#ea4a5a", "#f9a0aa", "#ffffff"],
					["#170f11", "#4d4043", "#978389", "#d0c6c9", "#e2dadd", "#f2ebee", "#fffeff"],
					["#1f1016", "#663d4a", "#b97d90", "#edbbca", "#f4d2dc", "#fae1e9", "#fffcfe"],
				],
				body: [
					["#07080c", "#161a24", "#2b3440", "#465665", "#6b7d8d", "#a9b4bf", "#eef1f5"],
					["#1d1217", "#5e4852", "#b8a2ac", "#eae0e5", "#f5eff2", "#fcf9fa", "#ffffff"],
					["#17100f", "#4d4145", "#94858b", "#cdc3c8", "#e0d8dc", "#f2edef", "#ffffff"],
					["#240308", "#571120", "#891c30", "#bf203c", "#de2f4e", "#f1788e", "#ffdbe1"],
				],
				etc: [
					["#040507", "#0e1118", "#1d232e", "#2e3846", "#526375", "#98a6b4", "#eef1f5"],
					["#241019", "#704052", "#bb7089", "#f0b0c5", "#f6cad8", "#fbe1ea", "#fffafc"],
					["#131315", "#383c41", "#73767b", "#a6a9af", "#c6c9cd", "#e8eaee", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.4995383194829178,
			mouth: {
				y: 0.59,
				width: 0.0646,
			},
			nose: {
				y: 0.530932594644506,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.05,
				width: 0.089,
				y: 0.471,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	anya: {
		enabled: true,
		name: {
			last: "melfissa",
			first: "anya",
			lastBefore: "melfi",
			lastAfter: "fissa",
			firstBefore: "an",
			firstAfter: "nya",
		},
		first: {
			mouth: {
				x: 0.5328947368421053,
				y: 0.85,
				width: 0.868421052631579,
				hasSub: true,
			},
			nose: {
				x: 0.5,
				y: 0.23076923076923078,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.11,
				xRight: 0.92,
				y: 0.32,
			},
			palettes: {
				hair: [
					["#160e1b", "#49313c", "#74525a", "#99797e", "#c49b95", "#e8c0ad", "#fff7ed"],
					["#2b1422", "#81462e", "#c08843", "#f8d176", "#ffe79e", "#fff2ca", "#fffff4"],
					["#201120", "#5e362e", "#916452", "#bf977a", "#e2b394", "#ffd4b0", "#fff6ea"],
					["#2c101e", "#7b352e", "#b56442", "#f6b575", "#ffd593", "#fff0cd", "#ffffff"],
				],
				body: [
					["#0a0a18", "#242237", "#41435d", "#61637c", "#9093ac", "#c2c7dc", "#ffffff"],
					["#2b1422", "#81462e", "#c08843", "#f8d176", "#ffe79e", "#fff2ca", "#fffff4"],
					["#170e1b", "#422536", "#714c63", "#9a7e90", "#c7a3ac", "#f5d3d8", "#ffffff"],
				],
				etc: [
					["#2b1422", "#81462e", "#c08843", "#f8d176", "#ffe79e", "#fff2ca", "#fffff4"],
					["#0a0a18", "#242237", "#41435d", "#61637c", "#9093ac", "#c2c7dc", "#ffffff"],
					["#170e1b", "#422536", "#714c63", "#9a7e90", "#c7a3ac", "#f5d3d8", "#ffffff"],
					["#191723", "#53464a", "#968781", "#cec8bc", "#e7e3d5", "#fffaf0", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5031166518254675,
			mouth: {
				y: 0.5525378450578807,
				width: 0.0675,
			},
			nose: {
				y: 0.4866429207479964,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.055,
				width: 0.109,
				y: 0.43766696349065004,
			},
			reuseBase: true,
			masks: {
				hair: [{levels: [0, 53, 99, 138, 171, 218, 255]}, {levels: [0, 78, 135, 182, 212, 237, 255]}],
				body: [{levels: [0, 45, 81, 110, 155, 219, 255]}, {levels: [0, 68, 134, 194, 218, 240, 255]}],
				etc: [{levels: [0, 67, 131, 186, 219, 244, 255]}],
			},
		},
	},

	reine: {
		enabled: true,
		name: {
			last: "pavolia",
			first: "reine",
			lastBefore: "pavo",
			lastAfter: "lia",
			firstBefore: "rei",
			firstAfter: "ne",
		},
		first: {
			mouth: {
				x: 0.4583333333333333,
				y: 0.4583333333333333,
				width: 0.9822857142857143,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.4956521739130435,
				y: 0.8734615384615385,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.22,
				xRight: 0.88,
				y: 0.4857142857142857,
			},
			palettes: {
				hair: [
					["#24132d", "#644569", "#a28bab", "#eee2ec", "#f8eef6", "#fffbfc", "#ffffff"],
					["#080e2e", "#111e4d", "#092f70", "#0b4691", "#414795", "#8464a6", "#ead1ef"],
				],
				body: [
					["#080b29", "#0e2048", "#103a77", "#19549d", "#2771ad", "#73a7d6", "#e8fbff"],
					["#301623", "#7b536d", "#c9b9ce", "#f5eff3", "#fdf9fd", "#ffffff", "#ffffff"],
					["#082338", "#12555d", "#308881", "#5dbab1", "#87d4c6", "#b2eade", "#f7ffff"],
				],
				etc: [
					["#411423", "#865445", "#b88e69", "#e9d2a4", "#fff0cd", "#fffce3", "#ffffff"],
					["#031332", "#062164", "#0044ab", "#0485d8", "#10dcdc", "#7ffafa", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.501,
			mouth: {
				y: 0.379,
				width: 0.055,
			},
			nose: {
				y: 0.347,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.033,
				width: 0.067,
				y: 0.283,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.68},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.7},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.66},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.53},
				],
			},
		},
	},

	zeta: {
		enabled: true,
		name: {
			last: "vestia",
			first: "zeta",
			lastBefore: "ves",
			lastAfter: "tia",
			firstBefore: "ze",
			firstAfter: "ta",
		},
		first: {
			mouth: {
				x: 0.4953,
				y: 0.4615,
				width: 0.9813,
				hasCutout: true,
			},
			nose: {
				x: 0.4375,
				y: 0.5714,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.2492,
				xRight: 0.9289,
				y: 0.6503,
			},
			palettes: {
				hair: [["#100a0f", "#3f343b", "#65616c", "#9b97a3", "#bbb7c2", "#e7e3ea", "#ffffff"]],
				body: [
					["#140709", "#6c5e61", "#aaa5a7", "#d6d1d3", "#f3f0f0", "#fcfafa", "#ffffff"],
					["#060203", "#130e0f", "#241e20", "#393135", "#4a4247", "#625b60", "#f2eef0"],
					["#150604", "#4a3932", "#867a71", "#a99886", "#baab9a", "#d3c7b4", "#fffaee"],
				],
				etc: [
					["#120c14", "#43455b", "#5b668f", "#6f82c8", "#859ae5", "#a8b7fa", "#f6f8ff"],
					["#120605", "#33201e", "#4d3a36", "#66504a", "#7e655c", "#b5a095", "#f6ebe2"],
				],
			},
		},
		second: {
			faceCenterX: 0.5005,
			mouth: {
				y: 0.5065,
				width: 0.0525,
			},
			nose: {
				y: 0.463,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0495,
				width: 0.087,
				y: 0.4025,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.8,
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.8,
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.85,
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	kaela: {
		enabled: true,
		name: {
			last: "kovalskia",
			first: "kaela",
			lastBefore: "koval",
			lastAfter: "skia",
			firstBefore: "kae",
			firstAfter: "ela",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.1369,
				xRight: 0.9087,
				y: 0.5667,
			},
			nose: {
				x: 0.4868,
				y: 0.2059,
				hasSub: true,
			},
			mouth: {
				x: 0.4971,
				y: 0.3448,
				width: 0.78,
				hasCutout: true,
			},
			palettes: {
				hair: [
					["#120b08", "#74481d", "#e8993f", "#fdd13f", "#fee077", "#fdefa6", "#fffdf2"],
					["#170a06", "#6e3518", "#c56a35", "#fd974a", "#ffb568", "#ffd69a", "#fff6e6"],
				],
				body: [
					["#040304", "#121113", "#1b1c1f", "#28282c", "#393a3f", "#5d5f66", "#e9e9ee"],
					["#120204", "#4d060a", "#85141a", "#b3242a", "#cc3b43", "#e8757a", "#fdecea"],
					["#110806", "#3b2319", "#5f3b2b", "#7b4f3d", "#97705c", "#c29c86", "#f7ebe2"],
				],
				etc: [
					["#1a0306", "#6d1016", "#b4201f", "#ea312e", "#ff4a45", "#ff8f86", "#fff1ec"],
					["#130a06", "#53361d", "#94713f", "#cda95f", "#ecce7e", "#fbf0a9", "#fffdee"],
					["#0b0a0a", "#34312e", "#635f59", "#94908b", "#c0bdb9", "#e8e5e2", "#ffffff"],
					["#08131f", "#1f4666", "#2f78ac", "#45a2da", "#5dc3f0", "#a5e2fc", "#f4fcff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.52,
				width: 0.062,
			},
			nose: {
				y: 0.4765,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0495,
				width: 0.093,
				y: 0.411,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	kobo: {
		enabled: true,
		name: {
			last: "kanaeru",
			first: "kobo",
			lastBefore: "kana",
			lastAfter: "naeru",
			firstBefore: "ko",
			firstAfter: "bo",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.185,
				xRight: 0.8962,
				y: 0.5098,
			},
			nose: {
				x: 0.187,
				y: 0.5983,
				hasSub: true,
			},
			mouth: {
				x: 0.4879,
				y: 0.4917,
				width: 0.8527,
				hasSub: true,
				hasCutout: true,
			},
			palettes: {
				hair: [
					["#0a0a26", "#1d285a", "#4a70a7", "#86b4dc", "#b2d7f4", "#d3ecfd", "#fffdfb"],
					["#150f26", "#3d3560", "#8a83a6", "#dcd5e2", "#f3edf4", "#fbf7fb", "#ffffff"],
				],
				body: [
					["#120d12", "#3c3341", "#867c88", "#d2cace", "#f1e9e8", "#fbf6f5", "#ffffff"],
					["#0d1030", "#24345f", "#3f6a90", "#6ba9c6", "#86cbd8", "#b0e6ec", "#f4fffd"],
					["#0a070a", "#201c21", "#47434a", "#77747f", "#a09aa0", "#c9c3c8", "#f7f1ec"],
				],
				etc: [
					["#12030a", "#3f0a12", "#941018", "#d8201f", "#f5383a", "#ff6d63", "#ffdcd6"],
					["#1c1210", "#4b3a30", "#94806a", "#dcc6a4", "#f1e2c8", "#faf1e0", "#fffffa"],
					["#050404", "#131013", "#2b272b", "#484549", "#6b666b", "#989498", "#f1eded"],
				],
			},
		},
		second: {
			faceCenterX: 0.4992,
			mouth: {
				y: 0.571,
				width: 0.058,
			},
			nose: {
				y: 0.5193,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0406,
				width: 0.0806,
				y: 0.4765,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.6,
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.7,
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.7,
					},
				],
			},
		},
	},

	calli: {
		enabled: true,
		name: {
			last: "mori",
			first: "calliope",
			lastBefore: "mori",
			lastAfter: "mori",
			firstBefore: "calli",
			firstAfter: "lliope",
		},
		first: {
			mouth: {
				x: 0.4946236559139785,
				y: 0.19101123595505615,
				width: 0.8817204301075269,
				hasSub: true,
			},
			nose: {
				x: 0.47058823529411764,
				y: 0.6944444444444444,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.15,
				xRight: 0.91,
				y: 0.5638297872340425,
			},
			palettes: {
				hair: [
					["#240f22", "#833952", "#cf7f98", "#f8ccde", "#ffe0ec", "#fff3f8", "#ffffff"],
					["#250d24", "#681837", "#b44063", "#e48096", "#ffa8b6", "#ffd4e0", "#fff6f8"],
				],
				body: [
					["#080609", "#171318", "#211f23", "#302c2c", "#4f474b", "#867882", "#f4e7e5"],
					["#180e15", "#482e30", "#705044", "#9b7f6c", "#cca381", "#ffe1aa", "#fffcf0"],
				],
				etc: [
					["#230716", "#5b0b27", "#960d3a", "#ca1748", "#f64963", "#ff939e", "#fff4ec"],
					["#2c0f1f", "#7d2347", "#c0496b", "#f68d9f", "#ffb1c5", "#ffdae4", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.49571317225253314,
			mouth: {
				y: 0.5416991426344505,
				width: 0.0646921278254092,
			},
			nose: {
				y: 0.49727201870615745,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0535,
				width: 0.0925,
				y: 0.4247856586126267,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 96, 162, 215, 231, 244, 255]}],
				body: [{levels: [0, 20, 38, 59, 90, 140, 255]}, {levels: [0, 49, 83, 118, 150, 194, 255]}],
				etc: [{levels: [0, 39, 74, 105, 130, 171, 255]}],
			},
		},
	},

	kiara: {
		enabled: true,
		name: {
			last: "takanashi",
			first: "kiara",
			lastBefore: "taka",
			lastAfter: "nashi",
			firstBefore: "kia",
			firstAfter: "ara",
		},
		first: {
			mouth: {
				x: 0.49382716049382713,
				y: 0.6590909090909091,
				width: 0.9135802469135802,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.3902439024390244,
				y: 0.7142857142857142,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.14583333333333334,
				xRight: 0.95,
				y: 0.5103448275862069,
			},
			palettes: {
				hair: [
					["#2e0d23", "#951033", "#e34139", "#ff8161", "#ffa573", "#ffd2ac", "#fffbe1"],
					["#111832", "#276070", "#6eb3ad", "#bdead7", "#d1f8d1", "#efffda", "#ffffff"],
					["#0d1533", "#1d4976", "#337fa2", "#63b8d6", "#95e3eb", "#d1fff9", "#ffffff"],
				],
				body: [
					["#330820", "#900e1d", "#d32d11", "#fd622a", "#ff9649", "#ffcb85", "#fff5d8"],
					["#090720", "#131336", "#242452", "#393e78", "#616ca4", "#97a2ce", "#f0f5ff"],
					["#1d112a", "#715674", "#cabbd1", "#fdfaff", "#ffffff", "#ffffff", "#ffffff"],
					["#270519", "#7e001d", "#b70a0a", "#f2270a", "#ff6a32", "#ffb263", "#fff2b0"],
				],
				etc: [
					["#081828", "#125668", "#1cab99", "#69ebc9", "#aeffdd", "#ddffef", "#ffffff"],
					["#201332", "#62612a", "#a5b42c", "#e0f962", "#f5ff9c", "#fcffd7", "#ffffff"],
					["#2b0f20", "#8e3326", "#db7341", "#febc6e", "#ffda94", "#fff2c7", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5006337135614702,
			mouth: {
				y: 0.5395014786649768,
				width: 0.06252640473172792,
			},
			nose: {
				y: 0.4816223067173637,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.051964512040557666,
				width: 0.084,
				y: 0.4224757076468103,
			},
			reuseBase: true,
			masks: {
				hair: [
					{levels: [0, 101, 150, 182, 211, 235, 255]},
					{levels: [0, 115, 165, 205, 222, 240, 255]},
					{levels: [0, 95, 137, 162, 198, 229, 255]},
				],
				body: [
					{levels: [0, 72, 109, 141, 164, 203, 255]},
					{levels: [0, 46, 76, 98, 133, 182, 255]},
					{levels: [0, 65, 108, 129, 156, 194, 255]},
				],
				etc: [
					{levels: [0, 84, 128, 170, 192, 219, 255]},
					{levels: [0, 107, 150, 184, 206, 231, 255]},
					{levels: [0, 87, 143, 182, 204, 226, 255]},
				],
			},
		},
	},

	ina: {
		enabled: true,
		name: {
			last: "ninomae",
			first: "ina'nis",
			lastBefore: "nino",
			lastAfter: "mae",
			firstBefore: "ina",
			firstAfter: "'nis",
		},
		first: {
			mouth: {
				x: 0.47058823529411764,
				y: 0.4090909090909091,
				width: 1.2235294117647058,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.4642857142857143,
				y: 0.72,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.16037735849056603,
				xRight: 0.9716981132075472,
				y: 0.5,
			},
			palettes: {
				hair: [
					["#0d081c", "#261933", "#483455", "#695982", "#977caf", "#cba9d5", "#fff1ff"],
					["#2e101e", "#7e312c", "#c2653c", "#f3a35f", "#ffc57b", "#ffe8b7", "#fffff1"],
					["#0b0914", "#21142d", "#342840", "#50445e", "#766486", "#ad99b9", "#ebdff4"],
					["#271121", "#8b382d", "#d67b4c", "#ffba76", "#ffd995", "#fff3c5", "#ffffff"],
				],
				body: [
					["#0b0811", "#221a2b", "#363141", "#554d5f", "#827589", "#b6a2ba", "#fffaff"],
					["#100a21", "#351e46", "#5c416e", "#876b9c", "#b398c4", "#dac9eb", "#fff8ff"],
					["#161328", "#665875", "#b1a3c2", "#e8e4ed", "#f5f1fc", "#ffffff", "#ffffff"],
				],
				etc: [
					["#200a1b", "#510e2a", "#762040", "#a94665", "#d67587", "#ffb8b6", "#fff0db"],
					["#1b0920", "#441438", "#753766", "#ad6ca2", "#ce8fb9", "#f2bfd5", "#fff7f9"],
					["#161328", "#665875", "#b1a3c2", "#e8e4ed", "#f5f1fc", "#ffffff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5013404825737265,
			mouth: {
				y: 0.5663538873994638,
				width: 0.04,
			},
			nose: {
				y: 0.524798927613941,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.036193029490616625,
				width: 0.062,
				y: 0.48525469168900803,
			},
			reuseBase: true,
			masks: {
				hair: [
					{levels: [0, 42, 70, 98, 137, 188, 255]},
					{levels: [0, 60, 108, 163, 186, 215, 255]},
					{levels: [0, 34, 58, 79, 103, 150, 255]},
				],
				body: [
					{levels: [0, 35, 58, 83, 115, 162, 255]},
					{levels: [0, 48, 89, 123, 143, 182, 255]},
					{levels: [0, 97, 173, 229, 242, 250, 255]},
				],
				etc: [{levels: [0, 39, 80, 119, 144, 192, 255]}],
			},
		},
	},

	gura: {
		enabled: true,
		name: {
			last: "gawr",
			first: "gura",
			lastBefore: "gawr",
			lastAfter: "gawr",
			firstBefore: "gu",
			firstAfter: "ra",
		},
		first: {
			mouth: {
				x: 0.4895833333333333,
				y: 0.9090909090909091,
				width: 1,
				hasSub: true,
			},
			nose: {
				x: 0.47058823529411764,
				y: 0.6595744680851063,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.052434456928838954,
				xRight: 0.9737827715355806,
				y: 0.5,
			},
			palettes: {
				hair: [
					["#121933", "#475777", "#9aaac3", "#e9eff7", "#f5f9fc", "#ffffff", "#ffffff"],
					["#07152e", "#173364", "#305e9d", "#589ede", "#8fd5f3", "#c5f6ff", "#ffffff"],
					["#0c1935", "#254566", "#649dbe", "#a3dfee", "#c6f4f6", "#eeffff", "#ffffff"],
				],
				body: [
					["#070e18", "#14283f", "#1f4e73", "#34749e", "#5f9fc6", "#aed4e8", "#f6fcff"],
					["#161b28", "#576072", "#adb4c1", "#e8eaee", "#f5f6f8", "#fefefe", "#ffffff"],
					["#13161f", "#3f4554", "#747b8b", "#a5abb8", "#bec3cd", "#dde1e8", "#ffffff"],
					["#0e1c33", "#25527a", "#4f97c2", "#8dcdea", "#b7e4f4", "#e2f6fc", "#ffffff"],
				],
				etc: [
					["#060a11", "#101b2b", "#1c2f46", "#2c4a69", "#54789b", "#a3c0d8", "#f2f8fc"],
					["#0d193a", "#18416a", "#2083b7", "#47c2ee", "#74e4ff", "#bafaff", "#ffffff"],
					["#0e1c33", "#25527a", "#4f97c2", "#8dcdea", "#b7e4f4", "#e2f6fc", "#ffffff"],
					["#13161f", "#3f4554", "#747b8b", "#a5abb8", "#bec3cd", "#dde1e8", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.49940828402366866,
			mouth: {
				y: 0.5696252465483235,
				width: 0.065,
			},
			nose: {
				y: 0.5088757396449705,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.05798816568047337,
				width: 0.09861932938856016,
				y: 0.44260355029585796,
			},
			masks: {
				hair: [
					{levels: [0, 100, 173, 225, 245, 251, 255]},
					{levels: [0, 75, 120, 156, 183, 222, 255], file: "tonal-hair-1"},
				],
				body: [{levels: [0, 40, 75, 104, 133, 186, 255]}, {levels: [0, 70, 129, 179, 205, 230, 255]}],
			},
		},
	},

	ame: {
		enabled: true,
		name: {
			last: "watson",
			first: "amelia",
			lastBefore: "watso",
			lastAfter: "tson",
			firstBefore: "ame",
			firstAfter: "melia",
		},
		first: {
			mouth: {
				x: 0.4764,
				y: 0.5976,
				width: 1.0104,
				hasSub: true,
			},
			nose: {
				x: 0.6049,
				y: 0.7932,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1956,
				xRight: 0.9196,
				y: 0.5612,
			},
			palettes: {
				hair: [
					["#271626", "#734432", "#c88f54", "#fad99b", "#ffeab8", "#fff4de", "#ffffff"],
					["#2e1421", "#793a2d", "#b86d43", "#f4cb94", "#ffe2b2", "#fff2dc", "#ffffff"],
				],
				body: [
					["#241329", "#795140", "#c99976", "#fae5cd", "#fff2de", "#fffff9", "#ffffff"],
					["#1b0c16", "#43202b", "#692e35", "#8f5048", "#be775f", "#eeb294", "#fff5d9"],
					["#171428", "#615b76", "#b8afc2", "#f2f0f3", "#fbfafa", "#ffffff", "#ffffff"],
					["#280b1e", "#760f2a", "#b12240", "#ea4f5f", "#ff8188", "#ffbfba", "#fffaf5"],
				],
				etc: [
					["#280b1e", "#760f2a", "#b12240", "#ea4f5f", "#ff8188", "#ffbfba", "#fffaf5"],
					["#231020", "#703347", "#b76f77", "#f2c8ca", "#ffe0dc", "#fff0ed", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5423728813559322,
			mouth: {
				y: 0.5623130608175474,
				width: 0.06580259222333001,
			},
			nose: {
				y: 0.4945164506480558,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0575,
				width: 0.105,
				y: 0.42572283150548357,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	irys: {
		enabled: true,
		name: {
			last: "",
			first: "iRyS",
			lastBefore: "",
			lastAfter: "",
			firstBefore: "ir",
			firstAfter: "RyS",
		},
		first: {
			nose: {
				x: 0.4864864864864865,
				y: 0.6595744680851063,
				hasSub: true,
				hasAdd: false,
			},
			mouth: {
				x: 0.5,
				y: 0.375,
				width: 0.8823529411764706,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: true,
				xLeft: 0.2568,
				xRight: 0.9454,
				y: 0.5285,
			},
			palettes: {
				hair: [
					["#18091e", "#480437", "#7d004f", "#b0005b", "#e5005b", "#ff3979", "#ffe8ee"],
					["#240719", "#740026", "#c7002b", "#f00035", "#ff3551", "#ff9997", "#ffebf5"],
				],
				body: [
					["#211631", "#5b4580", "#9780b4", "#bfabd7", "#e8daed", "#fdf9ff", "#ffffff"],
					["#07040b", "#160918", "#311027", "#551939", "#804567", "#b37694", "#ffe9fb"],
				],
				etc: [
					["#1b0014", "#61092a", "#aa0041", "#db1164", "#fb4791", "#ff9ccb", "#fffaff"],
					["#07050c", "#151020", "#31183a", "#532249", "#81497d", "#c0a3bc", "#fff6ff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.48365384615384616,
				width: 0.057692307692307696,
			},
			nose: {
				y: 0.44326923076923075,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.07,
				y: 0.3875,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.89},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.85},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.82},
				],
			},
		},
	},

	sana: {
		enabled: true,
		name: {
			last: "tsukumo",
			first: "sana",
			lastBefore: "tsuku",
			lastAfter: "kumo",
			firstBefore: "sa",
			firstAfter: "na",
		},
		first: {
			mouth: {
				x: 0.48695652173913045,
				y: 0.16279069767441862,
				width: 0.991304347826087,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.5185185185185185,
				y: 0.6341463414634146,
				hasSub: true,
				hasAdd: false,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.18,
				xRight: 0.92,
				y: 0.5046728971962616,
			},
			palettes: {
				hair: [["#322329", "#8a6b6a", "#cf9e8e", "#efd0b9", "#f0d9c6", "#e3f1ea", "#ffffff"]],
				body: [
					["#301822", "#87605a", "#c38c77", "#e7c7b1", "#ede1d3", "#eff6f2", "#ffffff"],
					["#020104", "#070b23", "#101540", "#121e70", "#293593", "#555cce", "#eeefff"],
					["#010104", "#040408", "#07070e", "#0c1030", "#171940", "#353967", "#d5d9ff"],
					["#321321", "#76394b", "#b65c71", "#d77e8a", "#e4979f", "#f0bcc5", "#fff5f5"],
				],
				etc: [
					["#2b1517", "#6d3927", "#b46934", "#e6a668", "#ffd588", "#ffeba9", "#ffffff"],
					["#250f27", "#7c0d49", "#be0057", "#ed007f", "#ff4fac", "#ff9cdd", "#fffaff"],
					["#261c35", "#52456f", "#8d74a4", "#bfa9ca", "#e8cdda", "#f6e5f1", "#ffffff"],
					["#0b0925", "#14134e", "#2e21b1", "#3032d0", "#5654ec", "#9193ff", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.419,
				width: 0.057,
			},
			nose: {
				y: 0.374,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.038,
				width: 0.066,
				y: 0.3245,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.88}],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.84},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.9},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	fauna: {
		enabled: true,
		name: {
			last: "ceres",
			first: "fauna",
			lastBefore: "ce",
			lastAfter: "res",
			firstBefore: "fau",
			firstAfter: "na",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.48,
				width: 0.9387755102040817,
				hasSub: true,
				hasAdd: true,
			},
			nose: {
				x: 0.37735849056603776,
				y: 0.76,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.24,
				xRight: 0.875,
				y: 0.5714285714285714,
			},
			palettes: {
				hair: [
					["#213740", "#538275", "#abd695", "#def2aa", "#f1ffce", "#fcfff0", "#ffffff"],
					["#112f48", "#235478", "#4da495", "#79dfb3", "#a0f4dc", "#c8fcf0", "#ffffff"],
				],
				body: [
					["#3c2534", "#837084", "#d4c3c6", "#fbf3eb", "#fffaf6", "#ffffff", "#ffffff"],
					["#0b1220", "#1d1b32", "#33384e", "#476377", "#63889a", "#93bfcb", "#f5ffff"],
				],
				etc: [
					["#171330", "#242252", "#2e3379", "#465ca3", "#4996bc", "#66e8dd", "#edffff"],
					["#563649", "#a58059", "#cea167", "#e4c88a", "#f7e3b4", "#fff0e3", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.465,
			mouth: {
				y: 0.55,
				width: 0.049,
			},
			nose: {
				y: 0.493,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.049,
				width: 0.09,
				y: 0.424,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.74},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.77},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.42},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.8},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.86},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.68},
				],
			},
		},
	},

	kronii: {
		enabled: true,
		name: {
			last: "ouro",
			first: "kronii",
			lastBefore: "ouro",
			lastAfter: "uro",
			firstBefore: "kro",
			firstAfter: "nii",
		},
		first: {
			mouth: {
				x: 0.4969,
				y: 0.2143,
				width: 1.0063,
				hasSub: true,
			},
			nose: {
				x: 0.4545,
				y: 0.4474,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1057,
				xRight: 0.9173,
				y: 0.4682,
			},
			palettes: {
				hair: [
					["#080912", "#2b2f47", "#424962", "#545a72", "#727a97", "#a1a9c5", "#eceefd"],
					["#03040c", "#080f2a", "#0d143f", "#161f57", "#2f3c78", "#6575ac", "#ccd6f3"],
				],
				body: [
					["#08141f", "#2c5a78", "#5d94b5", "#95cdee", "#b2e5fc", "#cdf4ff", "#f4feff"],
					["#030417", "#0a1550", "#0c1f85", "#1c3cc8", "#3f66f6", "#86a6ff", "#e4ecff"],
					["#262338", "#6f6a82", "#b3afc6", "#e3e1ef", "#f4f3fa", "#fcfbfe", "#ffffff"],
				],
				etc: [
					["#140b03", "#54350a", "#8f6212", "#c59a2b", "#e3bd55", "#f8e08a", "#fffbe0"],
					["#03051c", "#081a6e", "#0a2cc0", "#0f45f0", "#3f7dff", "#93c3ff", "#eefaff"],
				],
			},
		},
		second: {
			faceCenterX: 0.4994,
			mouth: {
				y: 0.4502,
				width: 0.0474,
			},
			nose: {
				y: 0.42,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0403,
				width: 0.0751,
				y: 0.3536,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	mumei: {
		enabled: true,
		name: {
			last: "nanashi",
			first: "mumei",
			lastBefore: "nana",
			lastAfter: "nashi",
			firstBefore: "mu",
			firstAfter: "mei",
		},
		first: {
			mouth: {
				x: 0.5021,
				y: 0.6667,
				width: 0.9627,
				hasCutout: true,
			},
			nose: {
				x: 0.5385,
				y: 0.7971,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1559,
				xRight: 0.9707,
				y: 0.5603,
			},
			palettes: {
				hair: [
					["#2b1512", "#5b4038", "#8a6a5e", "#ad8e80", "#c4a696", "#dcc4b5", "#fbf1e6"],
					["#3a2823", "#8a7268", "#cdbbae", "#eee4da", "#faf4ea", "#fefcf6", "#ffffff"],
					["#0c0403", "#1c110b", "#2c2015", "#41342a", "#5c4a3e", "#80695a", "#c9b5a4"],
				],
				body: [
					["#0b161b", "#1c2f37", "#2b464f", "#38606a", "#4b8186", "#64a5a5", "#c2e4e0"],
					["#1f1512", "#4a3d35", "#73655a", "#948577", "#ada091", "#cdbfae", "#f5eadb"],
					["#2f2523", "#857974", "#c1b8b3", "#e9e1dc", "#fcfaf6", "#fefdfb", "#ffffff"],
				],
				etc: [
					["#0f0807", "#201614", "#312523", "#443532", "#574643", "#776460", "#cdbdb6"],
					["#160d0b", "#33231f", "#4e3a34", "#694c44", "#82695e", "#a88c80", "#ead9cd"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.6385,
				width: 0.058,
			},
			nose: {
				y: 0.589,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0445,
				width: 0.0905,
				y: 0.538,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.8,
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
						highlightLimit: 0.8,
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	bae: {
		enabled: true,
		name: {
			last: "hakos",
			first: "baelz",
			lastBefore: "ha",
			lastAfter: "kos",
			firstBefore: "bae",
			firstAfter: "elz",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.1316,
				xRight: 0.903,
				y: 0.4862,
			},
			nose: {
				x: 0.5,
				y: 0.78,
				hasSub: true,
				hasAdd: false,
			},
			mouth: {
				x: 0.5,
				y: 0.38461538461538464,
				width: 0.96,
				hasSub: true,
				hasAdd: true,
			},
			palettes: {
				hair: [
					["#130509", "#530c09", "#ab170e", "#e92315", "#ff4934", "#ffaf9f", "#fff8ee"],
					["#211827", "#444863", "#939bc1", "#c4d2e8", "#e5edf5", "#f8fbff", "#ffffff"],
					["#030304", "#100e11", "#211e21", "#3f3838", "#665d5a", "#afa3a3", "#fff1e9"],
				],
				body: [
					["#1b1422", "#484254", "#888ba6", "#c8cfea", "#e2e4f2", "#f6f7fc", "#ffffff"],
					["#10080a", "#540c09", "#98170b", "#d82416", "#ef412a", "#ff9f91", "#fff7f5"],
					["#060506", "#120f13", "#211e22", "#312b30", "#65575b", "#afa4a3", "#fffefc"],
					["#331328", "#783716", "#c07013", "#ffce32", "#ffe662", "#fff4a1", "#fffffb"],
				],
				etc: [
					["#2a0c09", "#73440a", "#ca8a04", "#f5c508", "#ffe23d", "#fff892", "#ffffff"],
					["#101626", "#115058", "#298f8f", "#5be1d2", "#95fbef", "#cefff9", "#ffffff"],
					["#230806", "#5e0b0a", "#a0150c", "#db291c", "#ff5142", "#ffb19b", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.404,
				width: 0.048,
			},
			nose: {
				y: 0.3695,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.029,
				width: 0.053,
				y: 0.334,
			},
			maskShading: true,
			masks: {
				hair: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.9},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				body: [
					{levels: [0, 45, 91, 128, 166, 210, 255], highlightLimit: 0.78},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
				etc: [
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
					{levels: [0, 45, 91, 128, 166, 210, 255]},
				],
			},
		},
	},

	shiori: {
		enabled: true,
		name: {
			last: "novella",
			first: "shiori",
			lastBefore: "nove",
			lastAfter: "vella",
			firstBefore: "shio",
			firstAfter: "ori",
		},
		first: {
			mouth: {
				x: 0.4942,
				y: 0.4474,
				width: 0.78,
				hasCutout: true,
			},
			nose: {
				x: 0.46,
				y: 0.4706,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.2361,
				xRight: 0.9485,
				y: 0.4884,
			},
			palettes: {
				hair: [
					["#07060b", "#17161e", "#272631", "#3a3843", "#57545f", "#8d8893", "#e4dfe8"],
					["#1c1220", "#66536b", "#a591a8", "#d2c2d4", "#ebdfeb", "#f9f2f9", "#ffffff"],
				],
				body: [
					["#0b090c", "#262127", "#413b42", "#5c545d", "#7e747d", "#a99fa8", "#efe9ee"],
					["#120c22", "#33264f", "#513f78", "#6f5a9c", "#9283b6", "#b9addb", "#efeafa"],
					["#050509", "#14131a", "#24222c", "#3a3743", "#63606c", "#96929e", "#eceaf0"],
				],
				etc: [
					["#261c23", "#83727e", "#c5b6c0", "#ece3e8", "#f8f3f6", "#fefcfd", "#ffffff"],
					["#1d0705", "#6b2a14", "#ad5527", "#e0934a", "#f3b76c", "#fbdba3", "#fff6e6"],
				],
			},
		},
		second: {
			faceCenterX: 0.5005,
			mouth: {
				y: 0.4925,
				width: 0.062,
			},
			nose: {
				y: 0.448,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0415,
				width: 0.083,
				y: 0.384,
			},
			maskShading: true,
			masks: {
				hair: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				body: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
				etc: [{levels: [0, 45, 91, 128, 166, 210, 255]}, {levels: [0, 45, 91, 128, 166, 210, 255]}],
			},
		},
	},

	bijou: {
		enabled: true,
		name: {
			last: "koseki",
			first: "bijou",
			lastBefore: "kose",
			lastAfter: "seki",
			firstBefore: "bi",
			firstAfter: "jou",
		},
		first: {
			eyes: {
				areDifferent: false,
				xLeft: 0.176,
				xRight: 0.928,
				y: 0.5833,
			},
			nose: {
				x: 0.48,
				y: 0.4667,
				hasSub: true,
			},
			mouth: {
				x: 0.5,
				y: 0.55,
				width: 1.33,
				hasCutout: true,
			},
			palettes: {
				hair: [
					["#0d0a12", "#4c465a", "#9389a0", "#c5b8cb", "#dcd1e1", "#f1eaf5", "#ffffff"],
					["#1c0614", "#6b2450", "#b2588f", "#e386b8", "#fba6cc", "#fdc9e2", "#fff3fa"],
				],
				body: [
					["#1a0d14", "#6c5a66", "#bba9b6", "#e9dfe5", "#f6eff2", "#fdf9f9", "#ffffff"],
					["#050308", "#17101a", "#291c26", "#3b2a33", "#5a4550", "#97818c", "#f3e9ee"],
				],
				etc: [
					["#16040c", "#570f2c", "#95214e", "#c93a6c", "#ea6390", "#fba4bd", "#fff0f4"],
					["#0c0920", "#2b2667", "#4f45a8", "#7667d8", "#9c92f0", "#c9c4fb", "#f7f6ff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.4676,
				width: 0.04,
			},
			nose: {
				y: 0.4269,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0415,
				width: 0.079,
				y: 0.3756,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	nerissa: {
		enabled: true,
		name: {
			last: "ravencroft",
			first: "nerissa",
			lastBefore: "raven",
			lastAfter: "croft",
			firstBefore: "neri",
			firstAfter: "rissa",
		},
		first: {
			mouth: {
				x: 0.505,
				y: 0.14,
				width: 1.0,
				hasCutout: true,
			},
			nose: {
				x: 0.4902,
				y: 0.8118,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1459,
				xRight: 0.8837,
				y: 0.5766,
			},
			palettes: {
				hair: [
					["#070507", "#141114", "#211d20", "#322d30", "#4a444a", "#777580", "#dbe9ec"],
					["#070626", "#141a4f", "#232d78", "#3140aa", "#4354d6", "#7089f5", "#e6ecff"],
				],
				body: [
					["#140c14", "#5f555f", "#a49ba4", "#d9d3da", "#f4f0f3", "#fdfbfd", "#ffffff"],
					["#050304", "#121012", "#1f1c1d", "#302b2c", "#484343", "#777473", "#ebe9e6"],
				],
				etc: [
					["#060a1e", "#0f2350", "#1b418c", "#2a62c4", "#3f8be6", "#7cc6fb", "#eefaff"],
					["#1d1305", "#5b4415", "#9b7c2b", "#cfae4a", "#ecd683", "#faf0bd", "#fffdf0"],
				],
			},
		},
		second: {
			faceCenterX: 0.4985,
			mouth: {
				y: 0.445,
				width: 0.05,
			},
			nose: {
				y: 0.409,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.041,
				width: 0.072,
				y: 0.3395,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	fuwawa: {
		enabled: true,
		name: {
			last: "abyssgard",
			first: "fuwawa",
			lastBefore: "abyss",
			lastAfter: "gard",
			firstBefore: "fuwa",
			firstAfter: "wawa",
		},
		first: {
			mouth: {
				x: 0.4956,
				y: 0.5833,
				width: 0.9835,
				hasSub: true,
			},
			nose: {
				x: 0.5462,
				y: 0.8898,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.2556,
				xRight: 0.9352,
				y: 0.569,
			},
			palettes: {
				hair: [
					["#120b06", "#6c5847", "#c4af97", "#f6eadb", "#fdf5ec", "#fefaf5", "#ffffff"],
					["#0a1128", "#2e4475", "#7793c8", "#aec5ed", "#d3e1f8", "#e8f1fc", "#f7fbff"],
				],
				body: [
					["#070b1c", "#22345f", "#6182b7", "#a8caf2", "#bbe2f9", "#d8f1fd", "#f6fcff"],
					["#050407", "#121016", "#231f29", "#38323d", "#524c58", "#7b7583", "#d9d6de"],
					["#1f1826", "#5a5162", "#a29bab", "#d9d5df", "#f0edf4", "#faf8fc", "#ffffff"],
				],
				etc: [
					["#0a1330", "#2c4a86", "#7294d6", "#c8dafc", "#dcebff", "#ecf6ff", "#fbfeff"],
					["#0a0a24", "#1f2668", "#4a55c6", "#98abf4", "#d0defc", "#eff5ff", "#fdfeff"],
					["#050406", "#151217", "#262129", "#39333d", "#4f4853", "#77707b", "#dcd8df"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.5095,
				width: 0.0448,
			},
			nose: {
				y: 0.4693,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0495,
				width: 0.07,
				y: 0.4222,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 74, 108, 162, 220, 242, 255],
					},
					{
						levels: [0, 55, 112, 162, 212, 240, 255],
						highlightLimit: 0.55,
					},
				],
				body: [
					{
						levels: [0, 58, 107, 146, 170, 212, 255],
					},
				],
				etc: [
					{
						levels: [0, 52, 105, 181, 205, 230, 255],
					},
					{
						levels: [0, 52, 98, 157, 206, 235, 255],
					},
				],
			},
		},
	},

	mococo: {
		enabled: true,
		name: {
			last: "abyssgard",
			first: "mococo",
			lastBefore: "abyss",
			lastAfter: "gard",
			firstBefore: "moco",
			firstAfter: "co",
		},
		first: {
			mouth: {
				x: 0.4946,
				y: 0.5455,
				width: 0.9783,
				hasSub: true,
			},
			nose: {
				x: 0.49,
				y: 0.8718,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1851,
				xRight: 0.9543,
				y: 0.5585,
			},
			palettes: {
				hair: [
					["#120b06", "#6c5847", "#c4af97", "#f6eadb", "#fdf5ec", "#fefaf5", "#ffffff"],
					["#2b0413", "#7d1b3e", "#ca5a82", "#f99ec4", "#fdcbe2", "#ffe6f2", "#fff8fc"],
				],
				body: [
					["#1e040f", "#65183a", "#be5680", "#f99fbf", "#ffc4d2", "#ffe0e8", "#fff6f9"],
					["#050305", "#1c171f", "#373039", "#5a5461", "#7b7483", "#a8a2af", "#e6e3ea"],
					["#14121a", "#5b5768", "#aeaabb", "#e9e7f0", "#f8f7fb", "#fefdff", "#ffffff"],
				],
				etc: [
					["#2a0316", "#8a1b49", "#cf4d83", "#f797c0", "#ffb9dc", "#ffd9ec", "#fff6fb"],
					["#2b0a1c", "#742549", "#c94a7c", "#fb98c5", "#fecce9", "#fdeefa", "#ffffff"],
					["#030203", "#17141a", "#2f2a34", "#4b4550", "#6e6874", "#a09aa6", "#e4e1e8"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.5075,
				width: 0.045,
			},
			nose: {
				y: 0.4645,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0495,
				width: 0.07,
				y: 0.4222,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	elizabeth: {
		enabled: true,
		name: {
			last: "bloodflame",
			first: "elizabeth",
			lastBefore: "blood",
			lastAfter: "flame",
			firstBefore: "eliza",
			firstAfter: "beth",
		},
		first: {
			mouth: {
				x: 0.5105,
				y: 0.4698,
				width: 0.9754,
				hasSub: true,
			},
			nose: {
				x: 0.1052,
				y: 0.2499,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1613,
				xRight: 0.8744,
				y: 0.5364,
			},
			palettes: {
				hair: [
					["#130508", "#4c1319", "#872229", "#b8343a", "#d04340", "#e58d9b", "#ddb4f0"],
					["#0b0920", "#2a2358", "#4a4090", "#6257b0", "#6876d2", "#8fb0ee", "#e4ebff"],
				],
				body: [
					["#0a0405", "#3a1013", "#6e1e20", "#992c2b", "#b43a35", "#d26a60", "#f3c4ba"],
					["#0b0a10", "#4c4d63", "#8b8fae", "#bcc2dc", "#dfe0ec", "#f5f1f6", "#ffffff"],
					["#050303", "#1e1614", "#3a2a26", "#58403a", "#765850", "#9d8078", "#dccbc4"],
				],
				etc: [
					["#050b22", "#122a66", "#1f4fc0", "#3f78fb", "#4fa6ff", "#55dcff", "#ecfff6"],
					["#16040a", "#5c0e14", "#a01a1c", "#cf2a28", "#e4463c", "#f58a7c", "#ffe6e0"],
				],
			},
		},
		second: {
			faceCenterX: 0.5028,
			mouth: {
				y: 0.4522,
				width: 0.051,
			},
			nose: {
				y: 0.404,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0465,
				width: 0.0685,
				y: 0.353,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	gigi: {
		enabled: true,
		name: {
			last: "murin",
			first: "gigi",
			lastBefore: "mu",
			lastAfter: "rin",
			firstBefore: "gi",
			firstAfter: "gi",
		},
		first: {
			mouth: {
				x: 0.5,
				y: 0.6875,
				width: 0.77,
				hasCutout: true,
			},
			nose: {
				x: 0.4891,
				y: 0.9196,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1392,
				xRight: 0.9639,
				y: 0.5074,
			},
			palettes: {
				hair: [
					["#2f1b17", "#8a6048", "#c5967a", "#e9c2a1", "#f8dbbd", "#ffecd3", "#fffaef"],
					["#0e080a", "#2b1e21", "#433337", "#5b474d", "#7a636a", "#a58d92", "#e6d8d8"],
				],
				body: [
					["#2b1207", "#9c420f", "#dc6d1f", "#f8982d", "#ffb144", "#ffcb7c", "#ffebc9"],
					["#33200a", "#a86f1a", "#e2a634", "#fcca4b", "#ffdf62", "#fff08c", "#fffbd9"],
					["#1c0408", "#560b14", "#8c0e1b", "#c00b1f", "#e01a2c", "#f3555c", "#ffc6c0"],
				],
				etc: [
					["#1c0408", "#560b14", "#8c0e1b", "#c00b1f", "#e01a2c", "#f3555c", "#ffc6c0"],
					["#33200a", "#a86f1a", "#e2a634", "#fcca4b", "#ffdf62", "#fff08c", "#fffbd9"],
				],
			},
		},
		second: {
			faceCenterX: 0.4967,
			mouth: {
				y: 0.6395,
				width: 0.0566,
			},
			nose: {
				y: 0.6008,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0472,
				width: 0.08,
				y: 0.5505,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	cecilia: {
		enabled: true,
		name: {
			last: "immergreen",
			first: "cecilia",
			lastBefore: "immer",
			lastAfter: "green",
			firstBefore: "ceci",
			firstAfter: "lia",
		},
		first: {
			mouth: {
				x: 0.4946,
				y: 0.6364,
				width: 1.0,
				hasCutout: true,
			},
			nose: {
				x: 0.4714,
				y: 0.1739,
				hasSub: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.082,
				xRight: 0.8579,
				y: 0.5814,
			},
			palettes: {
				hair: [
					["#14110f", "#6a6460", "#a8a19d", "#d3cbc7", "#ece7e4", "#faf8f5", "#ffffff"],
					["#0b1713", "#2f5a48", "#4c9c7c", "#66c9a2", "#86e6bd", "#aef5d6", "#e9fff6"],
				],
				body: [
					["#020f09", "#033a1f", "#056138", "#0f8a53", "#1fb072", "#63dba6", "#d2fbea"],
					["#1c0406", "#6d0f1b", "#a81f2c", "#dd3b41", "#fc6462", "#ff9290", "#ffe3e0"],
					["#120c0a", "#382b28", "#5a4640", "#7b6055", "#a07d6c", "#c7a793", "#f6ebdf"],
				],
				etc: [
					["#1a100a", "#4e3a27", "#806344", "#ad8a62", "#d0b083", "#f0ddae", "#fffbe6"],
					["#1b0203", "#5e0207", "#980007", "#d3101c", "#f34558", "#ffa3b9", "#fff5f7"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.518,
				width: 0.046,
			},
			nose: {
				y: 0.483,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.047,
				width: 0.071,
				y: 0.418,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},

	raora: {
		enabled: true,
		name: {
			last: "panthera",
			first: "raora",
			lastBefore: "pan",
			lastAfter: "thera",
			firstBefore: "rao",
			firstAfter: "ora",
		},
		first: {
			mouth: {
				x: 0.5046,
				y: 0.5652,
				width: 1.0,
				hasCutout: true,
			},
			nose: {
				x: 0.9688,
				y: 0.6525,
				hasSub: true,
				hasAdd: true,
			},
			eyes: {
				areDifferent: false,
				xLeft: 0.1491,
				xRight: 0.8509,
				y: 0.6164,
			},
			palettes: {
				hair: [
					["#2b0714", "#7c2f4d", "#b84e76", "#dc6d92", "#f38cb0", "#ffaecb", "#ffe6f0"],
					["#33191f", "#8d6b74", "#c9aab3", "#ecd7dd", "#fdebf0", "#fff7f9", "#ffffff"],
				],
				body: [
					["#1e0410", "#5a1835", "#8c2950", "#b83c69", "#d4527f", "#e98aa9", "#fbdde7"],
					["#1f0508", "#6d1a27", "#a32e3d", "#d14b58", "#ea616c", "#f7939a", "#ffe2e4"],
					["#0b0a0c", "#2c292d", "#474349", "#636066", "#87838b", "#b9b6bf", "#f0eff3"],
				],
				etc: [
					["#1f120c", "#5c4332", "#94735a", "#c89d7c", "#e6bf96", "#f8e2b4", "#fffbe6"],
					["#0a1130", "#1c3578", "#2d55ae", "#4a7bd6", "#76a3f0", "#aecdfb", "#f2f8ff"],
					["#14161f", "#454a5c", "#757b91", "#a3a9bd", "#cdd2e0", "#eaedf5", "#ffffff"],
				],
			},
		},
		second: {
			faceCenterX: 0.5,
			mouth: {
				y: 0.5265,
				width: 0.054,
			},
			nose: {
				y: 0.4842,
			},
			eyes: {
				sides: "both",
				faceCenterXToEyeDistance: 0.0465,
				width: 0.08,
				y: 0.4285,
			},
			maskShading: true,
			masks: {
				hair: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				body: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
				etc: [
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
					{
						levels: [0, 45, 91, 128, 166, 210, 255],
					},
				],
			},
		},
	},
};
