import { expect } from 'chai';

import { StyleSheet, css, createTheme } from '../src/index.js';

describe('cssfun', () => {
    beforeEach(() => {
        StyleSheet.debug = false;
        StyleSheet.destroy();
        document.body.className = '';
        document.documentElement.removeAttribute('data-color-scheme', 'dark');
    });

    describe('StyleSheet', () => {
        it('must exists', () => {
            expect(StyleSheet).to.exist;
        });

        it('instance must be rendered as string', () => {
            const instance = css({ root : { color : 'red' } });
            expect(instance.toString()).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:red;}</style>`);
        });

        it('must add style element to the head', () => {
            const instance = css({ root : { color : 'red' } });
            const style = instance.el;
            expect(style).to.exist;
            expect(style.parentNode).to.be.equal(document.head);
            expect(document.querySelector(`style[data-fun-uid="${instance.uid}"]`)).to.be.equal(style);
        });

        it('must add style element once', () => {
            const instance = css({ root : { color : 'red' } });
            expect(document.querySelectorAll(`style[data-fun-uid="${instance.uid}"]`).length).to.be.equal(1);
            instance.attach();
            expect(document.querySelectorAll('style').length).to.be.equal(1);
            css({ root : { color : 'red' } });
            expect(document.querySelectorAll('style').length).to.be.equal(1);
        });

        it('must remove style element', () => {
            const instance = css({ root : { color : 'red' } });
            expect(document.querySelectorAll(`style[data-fun-uid="${instance.uid}"]`).length).to.be.equal(1);
            instance.destroy();
            expect(document.querySelectorAll('style').length).to.be.equal(0);
        });

        it('must be added to the registry', () => {
            const instance = css({ root : { color : 'red' } });
            expect(StyleSheet.registry).to.include(instance);
            expect(StyleSheet.registry.length).to.be.equal(1);
        });

        it('must be added to the registry once', () => {
            const instance = css({ root : { color : 'red' } });
            expect(StyleSheet.registry.length).to.be.equal(1);
            instance.attach();
            expect(StyleSheet.registry.length).to.be.equal(1);
            css({ root : { color : 'red' } });
            expect(StyleSheet.registry.length).to.be.equal(1);
        });

        it('must be removed registry', () => {
            const instance = css({ root : { color : 'red' } });
            expect(StyleSheet.registry).to.include(instance);
            instance.destroy();
            expect(StyleSheet.registry).to.not.include(instance);
            expect(StyleSheet.registry.length).to.be.equal(0);
        });

        it('must share the registry with a subclass that does not declare one', () => {
            class SubStyleSheet extends StyleSheet {}
            const instance = new SubStyleSheet({ root : { color : 'red' } }).attach();
            expect(StyleSheet.registry).to.include(instance);
            expect(SubStyleSheet.toString()).to.be.equal(StyleSheet.toString());
        });

        it('must use the registry declared by a subclass', () => {
            class SubStyleSheet extends StyleSheet {}
            SubStyleSheet.registry = [];
            const base = css({ root : { color : 'red' } });
            const sub = new SubStyleSheet({ root : { color : 'blue' } }).attach();
            expect(StyleSheet.registry).to.deep.equal([base]);
            expect(SubStyleSheet.registry).to.deep.equal([sub]);
            expect(StyleSheet.toCSS()).to.be.equal(base.render());
            expect(SubStyleSheet.toCSS()).to.be.equal(sub.render());
            StyleSheet.destroy();
            expect(SubStyleSheet.registry).to.deep.equal([sub]);
            expect(sub.el.parentNode).to.be.equal(document.head);
            SubStyleSheet.destroy();
            expect(SubStyleSheet.registry.length).to.be.equal(0);
            expect(sub.el).to.be.null;
        });

        it('must be rendered as element', () => {
            const instance = css({ root : { color : 'red' } });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:red;}</style>`);
        });

        it('must be instantiated with custom attributes', () => {
            const instance = css({ root : { color : 'red' } }, { attributes : { id : 'test' } });
            expect(instance.el.id).to.be.equal('test');
        });

        it('must escape a style end tag in a declaration value', () => {
            const instance = css({ root : { content : '"</style><script>x</script>"' } });
            expect(instance.toString()).to.be.equal(
                `<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{content:"\\3c /style><script>x</script>";}</style>`
            );
        });

        it('must escape a style end tag in a selector', () => {
            const instance = css({ '@global </style><script>x</script> p' : { color : 'red' } });
            expect(instance.toString()).to.not.include('</style><script>');
            expect(instance.toString()).to.include('\\3c /style>');
        });

        it('must not escape other uses of the less-than sign', () => {
            const instance = css({ '@media (width < 600px)' : { root : { color : 'red' } } });
            expect(instance.toString()).to.include('@media (width < 600px)');
        });

        it('must escape custom attribute values', () => {
            const instance = css({ root : { color : 'red' } }, { attributes : { nonce : '" onload="x' } });
            expect(instance.toString()).to.include('nonce="&quot; onload=&quot;x"');
        });

        it('must escape attribute values the way the DOM does', () => {
            const value = 'amp:& quote:" lt:< gt:> nbsp:\u00A0 apos:\'';
            const instance = css({ root : { color : 'red' } }, { attributes : { 'data-x' : value } });
            expect(instance.toString()).to.be.equal(instance.el.outerHTML);
            expect(instance.el.getAttribute('data-x')).to.be.equal(value);
        });

        it('must drop attribute names that are not legal', () => {
            // `attach` is not called: `setAttribute` rejects such a name on its own.
            const instance = new StyleSheet({ root : { color : 'red' } }, { attributes : { 'x><script' : 'y' } });
            expect(instance.toString()).to.be.equal(
                `<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:red;}</style>`
            );
        });

        it('must drop the uid attribute when the prefix makes its name illegal', () => {
            const instance = new StyleSheet({ root : { color : 'red' } }, { prefix : 'x"><script' });
            expect(instance.toString()).to.be.equal(
                `<style>.x-${instance.uid}-1{color:red;}</style>`
            );
        });

        it('must escape the styles rendered by the static toString', () => {
            css({ root : { content : '"</style>"' } });
            expect(StyleSheet.toString()).to.not.include('"</style>";');
        });

        it('must generate stable UIDs', () => {
            const instance = css({ root : { color : 'red' } });
            const instance2 = css({ root : { color : 'red' } });
            expect(instance.uid).to.be.equal(instance2.uid);
        });

        it('must override generateUid', () => {
            const instance = css({ root : { color : 'red' } }, { generateUid() { return this.prefix + '-1'; } });
            expect(instance.uid).to.be.equal('fun-1');
            expect(instance.el.outerHTML).to.be.equal(`<style data-fun-uid="fun-1">.${instance.prefix[0]}-${instance.uid}-1{color:red;}</style>`);
        });

        it('must override generateClassName', () => {
            const instance = css({ root : { color : 'red' } }, { generateClassName(className) { return `${this.uid}-${className}-test`; } });
            expect(instance.el.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.uid}-root-test{color:red;}</style>`);
        });

        it('must be instantiated with custom prefix', () => {
            const instance = css({ root : { color : 'red' } }, { prefix : 'test' });
            expect(instance.classes).to.have.property('root');
            expect(instance.classes.root).to.be.equal(`${instance.prefix[0]}-${instance.uid}-1`);
            expect(instance.el.outerHTML).to.be.equal(`<style data-test-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:red;}</style>`);
        });

        it('must run preinitialize at the start of the constructor', () => {
            let received;
            class PreSheet extends StyleSheet {
                preinitialize(styles, options) {
                    received = { styles, options };
                    this.prefix = 'pre';
                }
            }
            const styles = { root : { color : 'red' } };
            const options = { attributes : { id : 'x' } };
            const instance = new PreSheet(styles, options).attach();
            // Receives the constructor arguments.
            expect(received.styles).to.be.equal(styles);
            expect(received.options).to.be.equal(options);
            // Properties defined in preinitialize are used.
            expect(instance.prefix).to.be.equal('pre');
            expect(instance.el.getAttribute('data-pre-uid')).to.be.equal(instance.uid);
        });

        it('must let options take precedence over preinitialize', () => {
            class PreSheet extends StyleSheet {
                preinitialize() {
                    this.prefix = 'pre';
                }
            }
            const instance = new PreSheet({ root : { color : 'red' } }, { prefix : 'opt' });
            expect(instance.prefix).to.be.equal('opt');
        });

        it('must fall back to the static prefix of its own class', () => {
            class StaticSheet extends StyleSheet {}
            StaticSheet.prefix = 'statpre';
            const instance = new StaticSheet({ root : { color : 'red' } }).attach();
            expect(instance.prefix).to.be.equal('statpre');
            expect(instance.el.getAttribute('data-statpre-uid')).to.be.equal(instance.uid);
        });

        it('must accept a prefix declared as a getter', () => {
            class GetterSheet extends StyleSheet {
                get prefix() { return 'getpre'; }
            }
            const instance = new GetterSheet({ root : { color : 'red' } }).attach();
            expect(instance.prefix).to.be.equal('getpre');
            expect(instance.el.getAttribute('data-getpre-uid')).to.be.equal(instance.uid);
        });

        it('must let options override a prefix declared as a getter', () => {
            class GetterSheet extends StyleSheet {
                get prefix() { return 'getpre'; }
            }
            const instance = new GetterSheet({ root : { color : 'red' } }, { prefix : 'opt' }).attach();
            expect(instance.prefix).to.be.equal('opt');
            expect(instance.el.getAttribute('data-opt-uid')).to.be.equal(instance.uid);
        });

        it('must accept attributes declared as a getter', () => {
            class GetterSheet extends StyleSheet {
                get attributes() { return { id : 'getid' }; }
            }
            const instance = new GetterSheet({ root : { color : 'red' } }).attach();
            expect(instance.el.id).to.be.equal('getid');
        });

        it('must let options override attributes declared as a getter', () => {
            class GetterSheet extends StyleSheet {
                get attributes() { return { id : 'from-getter' }; }
            }
            const instance = new GetterSheet(
                { root : { color : 'red' } },
                { attributes : { id : 'from-option' } }
            ).attach();
            expect(instance.el.id).to.be.equal('from-option');
        });

        it('must accept attributes declared as a method', () => {
            class MethodSheet extends StyleSheet {
                attributes() { return { id : 'methodid' }; }
            }
            const instance = new MethodSheet({ root : { color : 'red' } }).attach();
            expect(instance.el.id).to.be.equal('methodid');
        });

        it('must accept a function as attributes', () => {
            const instance = css({ root : { color : 'red' } }, { attributes : () => ({ id : 'fnid' }) });
            expect(instance.el.id).to.be.equal('fnid');
            expect(instance.toString()).to.include('id="fnid"');
        });

        it('must evaluate the attributes function lazily on each render', () => {
            let id = 'first';
            const instance = css({ root : { color : 'red' } }, { attributes : () => ({ id }) });
            expect(instance.toString()).to.include('id="first"');
            id = 'second';
            expect(instance.toString()).to.include('id="second"');
        });

        it('must leave out attributes whose value is undefined or null', () => {
            const instance = css({ root : { color : 'red' } }, {
                attributes : { nonce : undefined, id : null, title : 'kept' }
            });
            expect(instance.toString()).to.be.equal(
                `<style title="kept" data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:red;}</style>`
            );
            expect(instance.el.hasAttribute('nonce')).to.be.equal(false);
            expect(instance.el.hasAttribute('id')).to.be.equal(false);
            expect(instance.el.getAttribute('title')).to.be.equal('kept');
        });

        it('must accept an attributes function that returns nothing', () => {
            const instance = css({ root : { color : 'red' } }, { attributes : () => undefined });
            expect(instance.toString()).to.include(`<style data-fun-uid="${instance.uid}">`);
        });

        it('must fall back to the attributes of the prototype', () => {
            let nonce;
            StyleSheet.prototype.attributes = () => ({ nonce });
            try {
                const instance = new StyleSheet({ root : { color : 'red' } });
                expect(instance.toString()).to.include(`<style data-fun-uid="${instance.uid}">`);
                nonce = 'abc';
                expect(instance.toString()).to.include('nonce="abc"');
                expect(instance.attach().el.getAttribute('nonce')).to.be.equal('abc');
                expect(css({ root : { color : 'red' } }, { attributes : { id : 'own' } }).toString()).to.not.include('nonce');
            } finally {
                delete StyleSheet.prototype.attributes;
            }
        });

        it('must apply renderers in order, each receiving the previous output', () => {
            const calls = [];
            const instance = new StyleSheet({ root : { color : 'red' } }, {
                renderers : [
                    (styles) => { calls.push('first'); return styles; },
                    () => { calls.push('second'); return 'done'; }
                ]
            });
            expect(instance.render()).to.be.equal('done');
            expect(calls).to.deep.equal(['first', 'second']);
        });

        it('must accept a function returning the renderers array', () => {
            const instance = new StyleSheet({ root : { color : 'red' } }, {
                renderers : () => ['parseStyles', 'renderStyles']
            });
            expect(instance.render()).to.be.equal(`.${instance.prefix[0]}-${instance.uid}-1{color:red;}`);
        });

        it('must call renderers with the instance as context', () => {
            let context;
            const instance = new StyleSheet({ root : {} }, {
                renderers : [function () { context = this; return ''; }]
            });
            instance.render();
            expect(context).to.be.equal(instance);
        });

        it('must use class references', () => {
            const instance = css({
                root : {},
                button : {},
                '$root $button' : { color : 'blue' }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1 .${instance.prefix[0]}-${instance.uid}-2{color:blue;}</style>`);
        });

        it('must use nested styles', () => {
            const instance = css({
                root : {
                    color : 'red',
                    '&:hover' : {
                        color : 'blue'
                    }
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:red;}.${instance.prefix[0]}-${instance.uid}-1:hover{color:blue;}</style>`);
        });

        it('must use deep nested styles', () => {
            const instance = css({
                root : {
                    margin : '5px'
                },
                button : {
                    color : 'red',
                    '&:hover' : {
                        color : 'blue',
                        '&:active' : {
                            color : 'green'
                        }
                    }
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{margin:5px;}.${instance.prefix[0]}-${instance.uid}-2{color:red;}.${instance.prefix[0]}-${instance.uid}-2:hover{color:blue;}.${instance.prefix[0]}-${instance.uid}-2:hover:active{color:green;}</style>`);
        });

        it('must use global styles', () => {
            const instance = css({
                '@global' : {
                    body : {
                        margin : 0
                    }
                },
                root : {
                    color : 'black'
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">body{margin:0;}.${instance.prefix[0]}-${instance.uid}-1{color:black;}</style>`);
        });

        it('must use nested global styles', () => {
            const instance = css({
                root : {
                    '@global' : {
                        a : {
                            color : 'red'
                        }
                    },
                    color : 'black'
                },
                button : {
                    color : 'blue'
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:black;}.${instance.prefix[0]}-${instance.uid}-1 a{color:red;}.${instance.prefix[0]}-${instance.uid}-2{color:blue;}</style>`);
        });

        it('must use goblal prefix', () => {
            const instance = css({
                '@global body' : {
                    margin : 0
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">body{margin:0;}</style>`);
        });

        it('must use nested global prefix', () => {
            const instance = css({
                root : {
                    color : 'black',
                    '@global a' : {
                        color : 'red'
                    }
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{color:black;}.${instance.prefix[0]}-${instance.uid}-1 a{color:red;}</style>`);
        });

        it('must support media queries', () => {
            const instance = css({
                root : {},
                '@media (min-width: 768px)' : {
                    '$root' : {
                        color : 'black',
                        '@global a' : {
                            color : 'green'
                        }
                    },
                    '@global a' : {
                        color : 'red'
                    },
                    '@global' : {
                        h1 : {
                            color : 'blue'
                        }
                    }
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">@media (min-width: 768px){.${instance.prefix[0]}-${instance.uid}-1{color:black;}.${instance.prefix[0]}-${instance.uid}-1 a{color:green;}a{color:red;}h1{color:blue;}}</style>`);
        });

        it('must render at-rule statements', () => {
            const instance = new StyleSheet({
                '@import' : 'url("reset.css") layer(base) supports(display: grid)',
                '@layer' : 'base, components, utilities',
                root : {
                    color : 'red'
                }
            });
            expect(instance.render()).to.be.equal(`@import url("reset.css") layer(base) supports(display: grid);@layer base, components, utilities;.${instance.prefix[0]}-${instance.uid}-1{color:red;}`);
        });

        it('must render an array value as repeated statements', () => {
            const instance = new StyleSheet({
                '@import' : ['url("reset.css")', 'url("theme.css") layer(base)'],
                root : {
                    color : 'red'
                }
            });
            expect(instance.render()).to.be.equal(`@import url("reset.css");@import url("theme.css") layer(base);.${instance.prefix[0]}-${instance.uid}-1{color:red;}`);
        });

        it('must render an array value as fallback declarations', () => {
            const instance = new StyleSheet({
                root : {
                    color : ['#eee', 'var(--bg)']
                }
            });
            expect(instance.render()).to.be.equal(`.${instance.prefix[0]}-${instance.uid}-1{color:#eee;color:var(--bg);}`);
        });

        it('must generate class names inside at-rule blocks', () => {
            const instance = css({
                '@layer base' : {
                    button : {
                        color : 'red',
                        '&:hover' : {
                            color : 'blue'
                        }
                    }
                }
            });
            const cls = instance.classes.button;
            expect(cls).to.exist;
            expect(instance.el.textContent).to.be.equal(`@layer base{.${cls}{color:red;}.${cls}:hover{color:blue;}}`);
        });

        it('must share a class name between at-rule blocks', () => {
            const instance = css({
                '@layer base' : {
                    button : {
                        color : 'red'
                    }
                },
                '@layer theme' : {
                    button : {
                        color : 'green'
                    }
                }
            });
            const cls = instance.classes.button;
            expect(Object.keys(instance.classes)).to.deep.equal(['button']);
            expect(instance.el.textContent).to.be.equal(`@layer base{.${cls}{color:red;}}@layer theme{.${cls}{color:green;}}`);
        });

        it('must generate class names inside nested at-rule blocks', () => {
            const instance = css({
                '@layer base' : {
                    '@media (min-width: 768px)' : {
                        '@supports (color: red)' : {
                            button : {
                                color : 'red'
                            }
                        }
                    }
                }
            });
            const cls = instance.classes.button;
            expect(instance.el.textContent).to.be.equal(`@layer base{@media (min-width: 768px){@supports (color: red){.${cls}{color:red;}}}}`);
        });

        it('must not generate class names inside at-rule blocks that hold no style rules', () => {
            const instance = css({
                '@keyframes wave' : {
                    from : {
                        opacity : 0
                    },
                    to : {
                        opacity : 1
                    }
                },
                '@property --my-color' : {
                    syntax : '"<color>"',
                    inherits : false,
                    initialValue : 'red'
                },
                '@page' : {
                    margin : '1cm'
                },
                '@layer base' : {
                    '@global' : {
                        body : {
                            margin : 0
                        }
                    }
                },
                root : {
                    animation : 'wave 1s'
                }
            });
            expect(Object.keys(instance.classes)).to.deep.equal(['root']);
            expect(instance.el.textContent).to.be.equal(
                '@keyframes wave{from{opacity:0;}to{opacity:1;}}' +
                '@property --my-color{syntax:"<color>";inherits:false;initial-value:red;}' +
                '@page{margin:1cm;}' +
                '@layer base{body{margin:0;}}' +
                `.${instance.classes.root}{animation:wave 1s;}`
            );
        });

        it('must not generate a class name for a key holding a plain value', () => {
            const instance = new StyleSheet({
                '@media (min-width: 768px)' : {
                    color : 'red'
                },
                foo : 'bar',
                root : {
                    color : 'blue'
                }
            });
            expect(Object.keys(instance.classes)).to.deep.equal(['root']);
        });

        it('must expand & inside a class declared in an at-rule block', () => {
            const instance = css({
                button : {
                    color : 'red'
                },
                '@media (min-width: 768px)' : {
                    button : {
                        '&:hover' : {
                            color : 'blue'
                        }
                    }
                }
            });
            const cls = instance.classes.button;
            expect(instance.el.textContent).to.be.equal(`.${cls}{color:red;}@media (min-width: 768px){.${cls}:hover{color:blue;}}`);
        });

        it('must render css variables', () => {
            const instance = css({
                root : {
                    '--my-var' : 'red',
                    color : 'var(--my-var)'
                }
            });
            const style = instance.el;
            expect(style.outerHTML).to.be.equal(`<style data-fun-uid="${instance.uid}">.${instance.prefix[0]}-${instance.uid}-1{--my-var:red;color:var(--my-var);}</style>`);
        });

        it('must not render null values in styles', () => {
            const instance = css({
                root : {
                    color : 'red',
                    backgroundColor : null,
                    margin : '10px',
                    padding : null,
                    border : '1px solid black'
                }
            });
            const style = instance.el;
            const cssText = style.textContent;
            // Verify that null values are not rendered.
            expect(cssText).to.include('color:red');
            expect(cssText).to.include('margin:10px');
            expect(cssText).to.include('border:1px solid black');
            expect(cssText).to.not.include('backgroundColor');
            expect(cssText).to.not.include('padding');
            expect(cssText).to.not.include('null');
        });

        it('must render empty string values in styles', () => {
            const instance = css({
                root : {
                    '--empty' : '',
                    color : 'red'
                }
            });
            const cssText = instance.el.textContent;
            // Empty strings are rendered. Only null and undefined are skipped.
            expect(cssText).to.include('--empty:;');
            expect(cssText).to.include('color:red');
        });

        it('must render all instances in registry as CSS string', () => {
            const instance1 = css({ root : { color : 'red' } });
            const instance2 = css({ button : { color : 'blue' } });
            const cssString = StyleSheet.toCSS();
            expect(cssString).to.be.equal(`.${instance1.prefix[0]}-${instance1.uid}-1{color:red;}.${instance2.prefix[0]}-${instance2.uid}-1{color:blue;}`);
        });

        describe('linked stylesheets', () => {
            const addLink = attributes => {
                const link = document.createElement('link');
                Object.keys(attributes).forEach(key => link.setAttribute(key, attributes[key]));
                document.head.appendChild(link);
                return link;
            };

            afterEach(() => {
                document.querySelectorAll('link').forEach(link => link.remove());
            });

            it('must list the uids of the registry in the link attributes', () => {
                const instance1 = new StyleSheet({ root : { color : 'red' } }).attach();
                const instance2 = new StyleSheet({ root : { color : 'blue' } }).attach();
                expect(StyleSheet.getLinkAttributes()).to.deep.equal({
                    'data-fun-uids' : `${instance1.uid} ${instance2.uid}`
                });
            });

            it('must return no attributes when the registry is empty', () => {
                expect(StyleSheet.getLinkAttributes()).to.deep.equal({});
            });

            it('must list each instance in the attribute of its own prefix', () => {
                const instance1 = new StyleSheet({ root : { color : 'red' } }).attach();
                const instance2 = new StyleSheet({ root : { color : 'blue' } }, { prefix : 'other' }).attach();
                const instance3 = new StyleSheet({ root : { color : 'green' } }).attach();
                expect(StyleSheet.getLinkAttributes()).to.deep.equal({
                    'data-fun-uids' : `${instance1.uid} ${instance3.uid}`,
                    'data-other-uids' : instance2.uid
                });
            });

            it('must drop the link attributes whose name is not legal', () => {
                const instance = new StyleSheet({ root : { color : 'red' } }).attach();
                // `attach` is not called: its check builds a selector from the prefix.
                StyleSheet.registry.push(new StyleSheet({ root : { color : 'blue' } }, { prefix : 'x"><script' }));
                expect(StyleSheet.getLinkAttributes()).to.deep.equal({ 'data-fun-uids' : instance.uid });
            });

            it('must read the registry of the class it is called on', () => {
                class SubStyleSheet extends StyleSheet {}
                SubStyleSheet.prefix = 'sub';
                SubStyleSheet.registry = [];
                css({ root : { color : 'red' } });
                const sub = new SubStyleSheet({ root : { color : 'blue' } }).attach();
                expect(SubStyleSheet.getLinkAttributes()).to.deep.equal({ 'data-sub-uids' : sub.uid });
                SubStyleSheet.destroy();
            });

            it('must not attach an instance listed by a link', () => {
                const instance = new StyleSheet({ root : { color : 'red' } });
                addLink({ rel : 'stylesheet', 'data-fun-uids' : `abc ${instance.uid} def` });
                instance.attach();
                expect(instance.el).to.be.undefined;
                expect(document.querySelectorAll('style').length).to.be.equal(0);
                expect(StyleSheet.registry).to.include(instance);
            });

            it('must check every link in the page', () => {
                const instance1 = new StyleSheet({ root : { color : 'red' } });
                const instance2 = new StyleSheet({ root : { color : 'blue' } });
                addLink({ 'data-fun-uids' : instance1.uid });
                addLink({ 'data-fun-uids' : instance2.uid });
                instance1.attach();
                instance2.attach();
                expect(document.querySelectorAll('style').length).to.be.equal(0);
            });

            it('must attach an instance a link does not list', () => {
                const instance = new StyleSheet({ root : { color : 'red' } });
                addLink({ 'data-fun-uids' : `${instance.uid}x x${instance.uid}` });
                instance.attach();
                expect(instance.el.parentNode).to.be.equal(document.head);
            });

            it('must attach an instance listed by a link with another prefix', () => {
                const instance = new StyleSheet({ root : { color : 'red' } });
                addLink({ 'data-other-uids' : instance.uid });
                instance.attach();
                expect(instance.el.parentNode).to.be.equal(document.head);
            });

            it('must not attach the instances listed by the link attributes', () => {
                const styles = { root : { color : 'red' } };
                const options = { prefix : 'other' };
                StyleSheet.registry.push(new StyleSheet(styles), new StyleSheet(styles, options));
                addLink(Object.assign({ rel : 'stylesheet' }, StyleSheet.getLinkAttributes()));
                css(styles);
                css(styles, options);
                expect(document.querySelectorAll('style').length).to.be.equal(0);
            });
        });
    });

    describe('css', () => {
        it('must exists', () => {
            expect(css).to.exist;
        });

        it('must instantiate a new StyleSheet', () => {
            const instance = css({ root : { color : 'red' } });
            expect(instance).to.be.instanceOf(StyleSheet);
        });
    });

    describe('createTheme', () => {
        it('must exists', () => {
            expect(createTheme).to.exist;
        });

        it('must create a new theme', () => {
            const theme = createTheme();
            expect(theme).to.be.instanceOf(StyleSheet);
        });

        it('must create a new theme with light color scheme', () => {
            const theme = createTheme({}, { colorScheme : 'light' });
            expect(theme).to.be.instanceOf(StyleSheet);
            document.body.classList.add(theme.classes.root);
            expect(getComputedStyle(document.body).getPropertyValue('color-scheme')).to.be.equal('light');
        });

        it('must create a new theme with light and dark color schemes', () => {
            const theme = createTheme({ light : { color : 'red' }, dark : { color : 'blue' } });
            expect(theme).to.be.instanceOf(StyleSheet);
            document.body.classList.add(theme.classes.root);
            expect(getComputedStyle(document.body).getPropertyValue('--fun-color')).to.be.equal('red');
            expect(getComputedStyle(document.body).getPropertyValue('color-scheme')).to.be.equal('light');
            document.documentElement.setAttribute('data-color-scheme', 'dark');
            expect(getComputedStyle(document.body).getPropertyValue('--fun-color')).to.be.equal('blue');
            expect(getComputedStyle(document.body).getPropertyValue('color-scheme')).to.be.equal('dark');
        });

        it('must create a new theme with normal color scheme', () => {
            const theme = createTheme({ normal : { color : 'red' } }, { colorScheme : 'normal' });
            expect(theme).to.be.instanceOf(StyleSheet);
            document.body.classList.add(theme.classes.root);
            expect(getComputedStyle(document.body).getPropertyValue('--fun-color')).to.be.equal('red');
            expect(getComputedStyle(document.body).getPropertyValue('color-scheme')).to.be.equal('normal');
        });

        it('must not render null values in theme vars', () => {
            const theme = createTheme({
                light : {
                    color : 'red',
                    backgroundColor : null,
                    margin : '10px',
                    padding : null,
                    border : '1px solid'
                },
                dark : {
                    color : 'blue',
                    backgroundColor : null,
                    margin : '20px',
                    border : '2px solid'
                }
            });
            document.body.classList.add(theme.classes.root);
            const style = theme.el;
            const cssText = style.textContent;
            // Verify that null values are not rendered in the CSS.
            expect(cssText).to.include('--fun-color');
            expect(cssText).to.include('--fun-margin');
            expect(cssText).to.include('--fun-border');
            expect(cssText).to.not.include('--fun-backgroundColor');
            expect(cssText).to.not.include('--fun-padding');
            expect(cssText).to.not.include('null');
            // Verify that CSS variables are not applied when they are null.
            expect(getComputedStyle(document.body).getPropertyValue('--fun-color')).to.be.equal('red');
            expect(getComputedStyle(document.body).getPropertyValue('--fun-margin')).to.be.equal('10px');
            expect(getComputedStyle(document.body).getPropertyValue('--fun-backgroundColor')).to.be.equal('');
            expect(getComputedStyle(document.body).getPropertyValue('--fun-padding')).to.be.equal('');
        });

        it('must produce CSS vars without prefix when options.cssVarsPrefix is empty string', () => {
            const theme = createTheme(
                { light : { color : 'red' }, dark : { color : 'navy' } },
                { cssVarsPrefix : '' }
            );
            document.body.classList.add(theme.classes.root);
            expect(getComputedStyle(document.body).getPropertyValue('--color')).to.be.equal('red');
            expect(theme.el.textContent).to.include('--color');
            expect(theme.el.textContent).to.not.include('--fun-');
        });

        it('must produce CSS vars without prefix when options.cssVarsPrefix is null', () => {
            const theme = createTheme(
                { light : { color : 'green' }, dark : { color : 'teal' } },
                { cssVarsPrefix : null }
            );
            document.body.classList.add(theme.classes.root);
            expect(getComputedStyle(document.body).getPropertyValue('--color')).to.be.equal('green');
            expect(theme.el.textContent).to.include('--color');
            expect(theme.el.textContent).to.not.include('--fun-');
        });

        it('must use custom cssVarsPrefix when provided', () => {
            const theme = createTheme(
                { light : { color : 'red' }, dark : { color : 'blue' } },
                { cssVarsPrefix : 'app' }
            );
            document.body.classList.add(theme.classes.root);
            expect(getComputedStyle(document.body).getPropertyValue('--app-color')).to.be.equal('red');
            expect(theme.el.textContent).to.include('--app-color');
        });
    });
});
