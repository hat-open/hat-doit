from pathlib import Path

from hat.doit import common
from hat.doit.js import (get_task_build_npm,
                         run_eslint)
from hat.doit.py import (get_task_build_wheel,
                         run_flake8)


__all__ = ['task_clean_all',
           'task_node_modules',
           'task_build',
           'task_build_py',
           'task_build_js',
           'task_check']


build_dir = Path('build')
src_py_dir = Path('src_py')
src_js_dir = Path('src_js')

build_py_dir = build_dir / 'py'
build_js_dir = build_dir / 'js'


def task_clean_all():
    """Clean all"""
    return {'actions': [(common.rm_rf, [build_dir])]}


def task_node_modules():
    """Install node_modules"""
    return {'actions': ['npm install --silent --progress false']}


def task_build():
    """Build"""
    return {'actions': None,
            'task_dep': ['build_py',
                         'build_js']}


def task_build_py():
    """Build Python wheel"""
    return get_task_build_wheel(src_dir=src_py_dir,
                                build_dir=build_py_dir)


def task_build_js():
    """Build JavaScript npm"""
    return get_task_build_npm(src_dir=src_js_dir,
                              build_dir=build_js_dir,
                              name='@hat-open/doit',
                              main=None,
                              exports={'./eslint': './eslint.js'})


def task_check():
    """Check"""
    return {'actions': [(run_flake8, [src_py_dir]),
                        (run_eslint, [src_js_dir])],
            'task_dep': ['node_modules']}
