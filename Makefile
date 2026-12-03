.PHONY: install dev build lint docs-serve docs-build clean

install:
	cd code && npm ci

dev:
	cd code && npm run dev

build:
	cd code && npm run build

lint:
	cd code && npm run lint

docs-serve:
	pip install -r docs/requirements.txt && mkdocs serve

docs-build:
	pip install -r docs/requirements.txt && mkdocs build

clean:
	rm -rf code/dist code/node_modules site
