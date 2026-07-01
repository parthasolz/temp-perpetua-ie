const path = require('path');
const { whenProd } = require('@craco/craco');
const HtmlCriticalWebpackPlugin = require('html-critical-webpack-plugin');

const enableCriticalCss = process.env.ENABLE_CRITICAL_CSS === 'true';

// const enableCriticalCss = false;

module.exports = {
    webpack: {
        configure: (webpackConfig) => {
            return {
                ...webpackConfig,
                plugins: [
                    ...webpackConfig.plugins,

                    ...whenProd(
                        () =>
                            enableCriticalCss
                                ? [
                                    new HtmlCriticalWebpackPlugin({
                                        base: path.resolve(__dirname, 'build'),
                                        src: 'index.html',
                                        dest: 'index.html',
                                        inline: true,
                                        minify: true,
                                        extract: true,
                                        width: 320,
                                        height: 565,
                                        penthouse: {
                                            blockJSRequests: false,
                                        },
                                    }),
                                ]
                                : [],

                        []
                    ),

                ],
                // devtool: 'source-map',
                // optimization: {
                //     splitChunks: {
                //         chunks: 'all',
                //         minSize: 10000,
                //         maxSize: 450000,
                //     },
                // },
            };
        },
    },
};
