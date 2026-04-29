export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},
	{
		path: '/home',
		name: 'Trang chủ',
		component: './Blog/Home',
		icon: 'HomeOutlined',
	},
	{
		path: '/post/:id',
		name: 'Chi tiết bài viết',
		component: './Blog/PostDetail',
		hideInMenu: true,
	},
	{
		path: '/about',
		name: 'Giới thiệu',
		component: './Blog/About',
		icon: 'UserOutlined',
	},
	{
		name: 'Quản lý Blog',
		path: '/admin',
		icon: 'SettingOutlined',
		routes: [
			{
				name: 'Quản lý Bài viết',
				path: 'posts',
				component: './Blog/Admin/PostManagement',
			},
			{
				name: 'Quản lý Thẻ',
				path: 'tags',
				component: './Blog/Admin/TagManagement',
			},
		],
	},
	{
		path: '/',
		redirect: '/home',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
