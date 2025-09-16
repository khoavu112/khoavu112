import{_ as s,c as o,j as t,b as a,o as i}from"./index-CqSC576e.js";const n={},c={class:"card"};function r(d,e){return i(),o("div",c,e[0]||(e[0]=[t(`<div class="font-semibold text-2xl mb-4" data-v-c8321708>Documentation</div><div class="font-semibold text-xl mb-4" data-v-c8321708>Get Started</div><p class="text-lg mb-4" data-v-c8321708> Ultima is an application template and is based on <a href="https://github.com/vuejs/create-vue" class="font-medium text-primary hover:underline" data-v-c8321708>create-vue</a>, the recommended way to start a Vite-powered Vue projects. </p><p class="text-lg mb-4" data-v-c8321708>To get started, extract the contents of the zip file, cd to the directory and install the dependencies with npm, yarn or pnpm.</p><pre class="app-code" data-v-c8321708><code data-v-c8321708>npm install
npm run dev</code></pre><p class="text-lg mb-4" data-v-c8321708>Navigate to <i class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-c8321708>http://localhost:5173/</i> to view the application in your local environment.</p><div class="font-semibold text-xl mb-4" data-v-c8321708>Structure</div><p class="text-lg mb-4" data-v-c8321708>Ultima consists of a couple folders, demos and layout have been separated so that you can easily remove what is not necessary for your application like the demos.</p><ul class="leading-normal list-disc pl-8 text-lg mb-4" data-v-c8321708><li data-v-c8321708><span class="text-primary font-medium" data-v-c8321708>src/layout</span>: Main layout files, needs to be present.</li><li data-v-c8321708><span class="text-primary font-medium" data-v-c8321708>src/views</span>: Demo pages like Dashboard.</li><li data-v-c8321708><span class="text-primary font-medium" data-v-c8321708>public/demo</span>: Publicly accessible assets used in demos</li><li data-v-c8321708><span class="text-primary font-medium" data-v-c8321708>public/layout</span>: Publicly accessible assets used in layout</li><li data-v-c8321708><span class="text-primary font-medium" data-v-c8321708>src/assets/demo</span>: Styles used in demos</li><li data-v-c8321708><span class="text-primary font-medium" data-v-c8321708>src/assets/layout</span>: Styles of the main layout</li></ul><div class="font-semibold text-xl my-4" data-v-c8321708>Layout Composable</div><p class="text-lg mb-4" data-v-c8321708> The <span class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-c8321708>src/layout/composables/layout.js</span> is a composable that manages the layout state changes including dark mode, PrimeVue theme, menu modes and states. Use this composable to change the initial configuration and handle changes reactively. </p><pre class="app-code" data-v-c8321708><code data-v-c8321708>&lt;script setup&gt;
import { useLayout } from &#39;@/layout/composables/layout&#39;;

const { layoutConfig } = useLayout();
    layoutConfig.menuMode = &#39;slim&#39;;                        // change to slim mode
    layoutConfig.darkTheme = !layoutConfig.darkTheme;      // change color scheme
&lt;/script&gt;
</code></pre><div class="font-semibold text-xl mb-4" data-v-c8321708>Menu</div><p class="text-lg mb-4" data-v-c8321708> Main menu is defined at <span class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-c8321708>src/layout/AppMenu.vue</span> file. Update the <i class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-c8321708>model</i> property to define your own menu items. </p><pre class="app-code" data-v-c8321708><code data-v-c8321708>&lt;script setup&gt;
import { ref } from &#39;vue&#39;;

import AppSubMenu from &#39;./AppSubMenu.vue&#39;;

const model = ref([
    {
        label: &#39;Dashboards&#39;,
        icon: &#39;pi pi-home&#39;,
        items: [
            {
                label: &#39;E-Commerce&#39;,
                icon: &#39;pi pi-fw pi-home&#39;,
                to: &#39;/&#39;
            },
            {
                label: &#39;Banking&#39;,
                icon: &#39;pi pi-fw pi-image&#39;,
                to: &#39;/dashboard-banking&#39;
            }
        ]
    },
    //...
</code></pre><div class="font-semibold text-xl mb-4" data-v-c8321708>Breadcrumb</div><p class="text-lg mb-4" data-v-c8321708> Breadcrumb component at the topbar section is dynamic and retrieves the path information from the router using the <span class="text-primary font-medium" data-v-c8321708>meta.breadcrumb</span> property. </p><pre class="app-code" data-v-c8321708><code data-v-c8321708>{
    path: &#39;/uikit/formlayout&#39;,
    name: &#39;formlayout&#39;,
    meta: {
        breadcrumb: [&#39;UI Kit&#39;, &#39;Form Layout&#39;]
    },
    component: () =&gt; import(&#39;@/views/uikit/FormLayout.vue&#39;)
},</code></pre><div class="font-semibold text-xl mb-4" data-v-c8321708>Topbar Theme</div><p data-v-c8321708> Theming of the topbar has 20 options to choose from, still if you&#39;d like to create your own theme then create a file like <span class="text-primary font-medium" data-v-c8321708>_topbar_mytopbar</span> under <span class="text-primary font-medium" data-v-c8321708>src/assets/layout/topbar/themes</span> folder with the content below using your own values. The style class name must begin with <span class="text-primary font-medium" data-v-c8321708>.layout-topbar-</span> prefix. </p><pre class="app-code" data-v-c8321708><code data-v-c8321708>.layout-topbar-mytheme {
    --topbar-bg: #1565C0;
    --topbar-start-bg: #0D47A1;
    --topbar-menu-button-bg:#FBC02D;
    --topbar-menu-button-hover-bg:#dda928;
    --topbar-menu-button-text-color:#212121;
    --topbar-item-text-color: #ffffff;
    --topbar-item-hover-bg: rgba(255,255,255,.12);
}
</code></pre><p data-v-c8321708>Next step is including your file in <span class="text-primary font-medium" data-v-c8321708>src/assets/layout/topbar/_topbar.scss</span> file.</p><pre class="app-code" data-v-c8321708><code data-v-c8321708>@import &#39;./themes/_topbar_mytopbar&#39;;</code></pre><p data-v-c8321708>Your topbar theme is now ready to use, navigate to AppComponent and set it as the default. See the <b data-v-c8321708>Default Configuration</b> section for details.</p><pre class="app-code" data-v-c8321708><code data-v-c8321708>const layoutService = ref({
    //...
    topbarTheme: &quot;mytheme&quot;
    //...
});</code></pre><div class="font-semibold text-xl mb-4" data-v-c8321708>Menu Theme</div><p data-v-c8321708> Main menu offers 12 built-in themes and building your own theme is quite trivial. First create a file like <span class="text-primary font-medium" data-v-c8321708>_menu_mymenu</span> under <span class="text-primary font-medium" data-v-c8321708>src/assets/layout/sidebar/themes</span> folder with the content below using your own values. The style class name must begin with <span class="text-primary font-medium" data-v-c8321708>.layout-menu-</span> prefix. </p><pre class="app-code" data-v-c8321708><code data-v-c8321708>.layout-menu-mytheme {
    --menu-bg:#FDFEFF;
    --root-menuitem-text-color:#657380;
    --menuitem-text-color:#515C66;
    --menuitem-hover-bg:rgba(0,0,0,.04);
    --active-menuitem-text-color:var(--p-primary-500);
    --active-menuitem-bg:var(--p-primary-50);
    --inline-menu-border-color:#e4e4e4;
}
</code></pre><p data-v-c8321708>Next step is including your file in <span class="text-primary font-medium" data-v-c8321708>src/assets/layout/sidebar/_sidebar.scss</span> file.</p><pre class="app-code" data-v-c8321708><code data-v-c8321708>@import &#39;./themes/_menu_mymenu.scss&#39;;</code></pre><p data-v-c8321708>Your menu theme is now ready to use, navigate to AppComponent and set it as the default. See the <b data-v-c8321708>Default Configuration</b> section for details.</p><pre class="app-code" data-v-c8321708><code data-v-c8321708>const layoutService = ref({
    //...
    menuTheme: &quot;mytheme&quot;
    //...
});</code></pre><div class="font-semibold text-xl mb-4" data-v-c8321708>Learn More</div><p class="text-lg mb-4" data-v-c8321708>To learn more about how PrimeVue templates are implemented, visit the Sakai open source repository, Ultima utilizes a similar structure as Sakai.</p>`,34),a("div",{class:"video-container mb-4"},[a("iframe",{class:"video",width:"560",height:"315",src:"https://www.youtube.com/embed/Ni_Yecfxv_g?si=11QMilH9sf06Xwi5",frameborder:"0",allowfullscreen:""})],-1),t('<div class="font-semibold text-xl mb-4" data-v-c8321708>Tailwind CSS</div><p class="text-lg mb-4" data-v-c8321708>The demo pages are developed using Tailwind CSS along with tailwind-primeui plugin, whereas the core application shell mainly uses custom CSS.</p><div class="font-semibold text-xl mb-4" data-v-c8321708>Variables</div><p class="text-lg mb-4" data-v-c8321708> CSS variables used in the template derive their values from the PrimeVue styled mode presets, use the files under <span class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-c8321708>src/assets/layout/variables</span> to customize according to your requirements. </p>',4)]))}const p=s(n,[["render",r],["__scopeId","data-v-c8321708"]]);export{p as default};
