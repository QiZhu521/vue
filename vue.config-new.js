'use strict';
const path = require('path');
const webpack = require('webpack'); // 引入webpack

function resolve(dir) {
    return path.join(__dirname, dir);
}
const TerserPlugin = require('terser-webpack-plugin')
const CompressionPlugin = require('compression-webpack-plugin');
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin');
// const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

const name = process.env.VUE_APP_TITLE || '宝临防爆CIS安工智控系统'; // 网页标题
const port = process.env.port || process.env.npm_config_port || 80; // 端口

module.exports = {
    runtimeCompiler: true,
    publicPath: process.env.NODE_ENV === 'production' ? '/' : '/',
    outputDir: 'vue',
    assetsDir: 'static',
    productionSourceMap: false,
    // 核心：转译cesium模块
    transpileDependencies: ['cesium'],
    devServer: {
        host: '0.0.0.0',
        port: port,
        open: true,
        proxy: {
            [process.env.VUE_APP_BASE_API]: {
                target: process.env.VUE_APP_SERVER_API_URL,
                changeOrigin: true,
                pathRewrite: {
                    ['^' + process.env.VUE_APP_BASE_API]: '',
                },
            }
        },
        disableHostCheck: true,
    },
    css: {
        loaderOptions: {
            sass: {
                sassOptions: { outputStyle: 'expanded' },
            },
        },
    },
    configureWebpack: {
        name: name,
        resolve: {
            alias: {
                '@': resolve('src'),
                cesium: path.resolve(__dirname, 'node_modules/cesium/Build/Cesium')
            },
        },
        plugins: [
            // Cesium全局变量定义
            new webpack.DefinePlugin({
                CESIUM_BASE_URL: JSON.stringify('./static/cesium')
            }),
            new CompressionPlugin({
                cache: false,
                test: /\.(js|css|html)?$/i,
                filename: '[path].gz[query]',
                algorithm: 'gzip',
                threshold: 10240,
                minRatio: 0.8,
                deleteOriginalAssets: false,
            }),
            new MonacoWebpackPlugin(),
        ],
        // 适配Webpack 4.x的module规则
        module: {
            rules: [
                // 处理Cesium的ES6+语法
                {
                    test: /\.m?js$/,
                    include: [
                        resolve('node_modules/cesium')
                    ],
                    use: {
                        loader: 'babel-loader',
                        options: {
                            presets: [
                                ['@babel/preset-env', {
                                    targets: {
                                        chrome: '68',
                                        firefox: '60',
                                        ie: '11',
                                        safari: '12'
                                    },
                                    useBuiltIns: 'usage',
                                    corejs: 3
                                }]
                            ],
                            plugins: [
                                '@babel/plugin-proposal-optional-chaining',
                                '@babel/plugin-proposal-nullish-coalescing-operator'
                            ]
                        }
                    }
                },
                // 【关键修复】Webpack 4.x 使用 file-loader 替代 asset/resource
                {
                    test: /\.(gltf|glb|bin|png|jpg|jpeg|gif|svg|woff|woff2|ttf|eot)$/,
                    loader: 'file-loader',
                    options: {
                        name: 'static/cesium/[hash].[ext]'
                    }
                }
            ]
        },
        optimization: {
            minimizer:
                process.env.NODE_ENV === 'production'
                    ? [
                        new TerserPlugin({
                            terserOptions: {
                                ecma: undefined,
                                warnings: false,
                                parse: {},
                                compress: {
                                    drop_console: true,
                                    drop_debugger: true,
                                }
                            }
                        })
                    ]
                    : [
                        new TerserPlugin({
                            terserOptions: {
                                ecma: undefined,
                                warnings: false,
                                parse: {},
                                compress: {
                                    drop_debugger: true
                                }
                            }
                        })
                    ],
            runtimeChunk: 'single',
            splitChunks: {
                chunks: 'all',
                maxInitialRequests: Infinity,
                minSize: 20000,
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/
                    }
                }
            }
        },
        performance: {
            hints: false // 关闭体积警告
        }
    },
    chainWebpack(config) {
        config.plugins.delete('preload');
        config.plugins.delete('prefetch');

        // set svg-sprite-loader
        config.module.rule('svg').exclude.add(resolve('src/assets/icons')).end();
        config.module
            .rule('icons')
            .test(/\.svg$/)
            .include.add(resolve('src/assets/icons'))
            .end()
            .use('svg-sprite-loader')
            .loader('svg-sprite-loader')
            .options({
                symbolId: 'icon-[name]',
            })
            .end();

        config.when(process.env.NODE_ENV !== 'development', (config) => {
            config
                .plugin('ScriptExtHtmlWebpackPlugin')
                .after('html')
                .use('script-ext-html-webpack-plugin', [
                    {
                        inline: /runtime\..*\.js$/,
                    },
                ])
                .end();
            config.optimization.splitChunks({
                chunks: 'all',
                cacheGroups: {
                    libs: {
                        name: 'chunk-libs',
                        test: /[\\/]node_modules[\\/]/,
                        priority: 10,
                        chunks: 'initial',
                    },
                    elementUI: {
                        name: 'chunk-elementUI',
                        priority: 20,
                        test: /[\\/]node_modules[\\/]_?element-ui(.*)/,
                    },
                    commons: {
                        name: 'chunk-commons',
                        test: resolve('src/components'),
                        minChunks: 3,
                        priority: 5,
                        reuseExistingChunk: true,
                    },
                },
            });
            config.optimization.runtimeChunk('single'),
                {
                    from: path.resolve(__dirname, './public/robots.txt'),
                    to: './',
                };
        });

        config.module.rule('ymls')
            .test(/\.yml|\.md$/)
            .use('url-loader')
            .loader('url-loader')
            .end();

        config.plugin('monaco').use(new MonacoWebpackPlugin());
    },
};
