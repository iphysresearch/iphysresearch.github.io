#!/usr/bin/python
# -*- coding:utf-8 -*-

"""Documentation"""
# import json
import shutil

# import sys

from jinja2 import Environment, FileSystemLoader, Markup
from markdown import Markdown  # pip install Markdown
import datetime
import sys
import codecs
import os

# https://distill.pub/guide/
from extensions.footnotes_dt import FootnoteExtension
from extensions.dt_cite import CiteExtension
from extensions.dt_code import FencedCodeExtension
from extensions.meta_data import MetaExtension
from extensions.appendix import AppendixExtension
from extensions.checkbox import ChecklistExtension
# from extensions.dt_cite2 import

# import pypinyin

Working_DIR = '/Users/herb/My_Writing_Project/iphysresearch.github.io'
os.chdir(Working_DIR)
sys.path.append(Working_DIR)


def render(md_address):
    """渲染html页面
    :param md_address:
    :return:
    """
    with codecs.open(md_address, "r", "utf-8") as f:
        text = f.read()
        md = Markdown(
            extensions=[
                CiteExtension(),
                FootnoteExtension(),
                FencedCodeExtension(),
                ChecklistExtension(),
                MetaExtension(),
                AppendixExtension(),
                "meta",
                "nl2br",
                "tables",
                "toc",
                "wikilinks",
            ],
            output_format="html5",
        )
        _ = md.convert(text)

    try:
        bib_address = os.path.join("/".join(md_address.split('/')[:-1]), [file for file in os.listdir("/".join(md_address.split('/')[:-1])) if '.bib' in file][0])
        with codecs.open(bib_address, "r", "utf-8") as f:
            bib = f.read()
        # print(bib)
    except Exception:
        bib = ''

    meta_data = md.Meta
    for key in meta_keys:
        meta_data[key] = md.Meta.setdefault(key, ["No {}".format(key)])
    # meta_data["updatedDate"] = datetime.datetime.today()
    env = Environment(loader=FileSystemLoader("templates"))
    env.filters["markdown"] = lambda text: Markup(md.convert(text))
    template = env.get_template("template.html")
    # print(text)
    text = template.render(
        meta_data=meta_data, text=text, bib=bib, appendix=md.Appendix + "\n---\n---"
    )
    return text


def save_html(out_path, html):
    """保存html至文件
    :param out_path:
    :param html:
    :return:
    """
    base_folder = os.path.dirname(out_path)
    if not os.path.exists(base_folder):
        os.makedirs(base_folder)

    with codecs.open(out_path, "w+", "utf-8") as f:
        f.write(html)


def clean(OUTPUT_CONTENT):
    """清理输出文件夹
    """
    for DIR in [OUTPUT_CONTENT, ]:
        if os.path.exists(DIR):
            shutil.rmtree(DIR)
        pass


def generate_all(INPUT_CONTENT, OUTPUT_CONTENT):
    # print(OUTPUT_CONTENT)
    os.system('echo %s' % OUTPUT_CONTENT.split('/')[-1])
    clean(OUTPUT_CONTENT)

    file_list = [file for file in os.listdir(INPUT_CONTENT) if ".md" in file]
    for file in file_list:
        HTML = render(os.path.join(INPUT_CONTENT, file))
        save_html(os.path.join(OUTPUT_CONTENT, file.split(".md")[0] + ".html"), HTML)


if __name__ == "__main__":

    # CSS/JS文件路径，默认为`/static/`
    STATIC_ROOT = "/"
    CURRENT_ROOT = "./"

    # Markdown文件读取目录
    INPUT_CONTENT = Working_DIR + "/md/"
    INPUT_CONTENT_Intro2sp = Working_DIR + "/md/Intro2sp/"
    INPUT_CONTENT_Apaperaday = Working_DIR + "/md/apaperaday/"
    INPUT_CONTENT_Report = Working_DIR + "/md/report/"
    INPUT_CONTENT_Collections = Working_DIR + "/md/Collections/"
    INPUT_CONTENT_Tutorial = Working_DIR + "/md/Tutorial/"

    meta_keys = [
        "title",
        "description",
        "authors",
        "authors_url",
        "affiliations",
        "affiliations_url",
        "publisheddate",
        "updateddate",
        "id",
    ]

    # 模板目录
    DIR_TEMPLATE = Working_DIR + "/templates/"

    # html生成输出目录
    DIR_BLOG = Working_DIR + "/blog/"
    DIR_NOTES = os.path.join(DIR_BLOG, "notes")
    DIR_Intro2sp = os.path.join(DIR_BLOG, "Intro2sp")
    DIR_Apaperaday = os.path.join(DIR_BLOG, "apaperaday")
    DIR_Report = os.path.join(DIR_BLOG, "report")
    DIR_Collections = os.path.join(DIR_BLOG, "Collections")
    DIR_Tutorial = os.path.join(DIR_BLOG, "Tutorial")
    # DIR_ARTICLES = DIR_PAGES + "articles/"
    # DIR_TAGS = DIR_PAGES + "tags/"

    # TODO: 添加使用命令行方式：生成、清理、启动
    # TODO: 处理 template.v1.js 中的 Updates and Corrections + Citations and Reuse
    # TODO: Paper 的引用可以在一行内多次引用
    # TODO: 如何为每个文章声明知识产权，以及 DOI？
    # ## TODO: 自适应解析图片，并可以放大预览
    # ## TODO: 脚注是可以点击跳转的
    # ## TODO: 页面内的引用跳转+页面间的引用跳转
    # ## TODO: 数学公式可以引用，数学公式的标号可以选择性标记
    # ## TODO: 多级列表功能
    # generate_all(INPUT_CONTENT, DIR_NOTES)
    generate_all(INPUT_CONTENT_Intro2sp, DIR_Intro2sp)
    generate_all(INPUT_CONTENT_Apaperaday, DIR_Apaperaday)
    generate_all(INPUT_CONTENT_Report, DIR_Report)
    generate_all(INPUT_CONTENT_Collections, DIR_Collections)
    generate_all(INPUT_CONTENT_Tutorial, DIR_Tutorial)
    pass
