.PHONY: install dev preview build build-dev cv clean

JEKYLL = bundle exec jekyll
HOST = 0.0.0.0
DEV_CONFIG = _config.yml

ifneq ("$(wildcard _config_dev.yml)","")
DEV_CONFIG = _config.yml,_config_dev.yml
endif

install:
	bundle install

dev:
	JEKYLL_ENV=development $(JEKYLL) serve --livereload --drafts --host $(HOST) --config $(DEV_CONFIG)

preview:
	JEKYLL_ENV=production $(JEKYLL) serve --livereload --host $(HOST) --config _config.yml

build:
	JEKYLL_ENV=production $(JEKYLL) build --config _config.yml

build-dev:
	JEKYLL_ENV=development $(JEKYLL) build --drafts --config $(DEV_CONFIG)

cv:
	cd cv && pdflatex -interaction=nonstopmode main.tex && pdflatex -interaction=nonstopmode main.tex
	cp cv/main.pdf cv.pdf
	rm -f cv/main.aux cv/main.log cv/main.out cv/main.pdf

clean:
	$(JEKYLL) clean
