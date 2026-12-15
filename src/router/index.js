import { createRouter, createWebHashHistory } from 'vue-router'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }, {
      path: '/',
      name: 'PageView',
      component: () => import('@/view/PageView.vue'),
      children: [
        {
          path: '/',
          redirect: '/home'
        }, {
          path: '/home',
          name: 'home',
          component: () => import('@/view/HomePage.vue'),
          meta: {
            title: '首页'
          }
        }, {
          path: '/software',
          name: 'software',
          component: () => import('@/view/Software.vue'),
          meta: {
            title: '软件产品'
          },
          children: [
            {
              path: '/software',
              redirect: '/software/smartTown'
            },
            {
              path: '/software/smartTown',
              name: 'smartTown',
              component: () => import('@/view/Software_smartTown.vue'),
              meta: {
                title: '软件产品丨智能小镇管理系统'
              }
            },
            {
              path: '/software/bigData',
              name: 'bigData',
              component: () => import('@/view/Software_bigData.vue'),
              meta: {
                title: '软件产品丨大数据管理系统'
              }
            }
          ]
        }, {
          path: '/service',
          name: 'service',
          component: () => import('@/view/Service.vue'),
          meta: {
            title: '相关服务'
          }
        }, {
          path: '/newsinformation',
          name: 'newsinformation',
          component: () => import('@/view/NewsInformation.vue'),
          meta: {
            title: '新闻动态'
          }
        }, {
          path: '/companyintroduction',
          name: 'companyintroduction',
          component: () => import('@/view/CompanyIntroduction.vue'),
          meta: {
            title: '公司介绍'
          }
        }, {
          path: '/jobchance',
          name: 'jobchance',
          component: () => import('@/view/JobChance.vue'),
          meta: {
            title: '工作机会'
          }
        }, {
          path: '/contactus',
          name: 'contactus',
          component: () => import('@/view/ContactUs.vue'),
          meta: {
            title: '联系我们'
          }
        },
        {
          path: '/servicedetail',
          name: 'servicedetail',
          component: () => import('@/view/ServiceDetail.vue'),
          meta: {
            title: '相关服务'
          }
        }
      ]
    }
  ]
})
