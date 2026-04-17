module.exports = function(grunt) {

    grunt.initConfig({

        less: {
            development: {
                files: {
                    'build/style.css': 'src/style.less'
                }
            }
        },

        uglify: {
            build: {
                files: {
                    'build/script.min.js': 'src/script.js'
                }
            }
        }

    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    grunt.registerTask('default', ['less', 'uglify']);
};