.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1657 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1657 demo
grafico:
	./bin/ara1657 grafico assets/grafico.svg
serve:
	./bin/ara1657 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1657 grafico .check-grafico.svg
	diff assets/grafico.svg .check-grafico.svg
	rm -f .check-grafico.svg
	./bin/ara1657 demo > /dev/null
	./bin/ara1657 simulate exemplo/sir.json > /dev/null
clean:
	rm -rf target __pycache__ node_modules bin/.ara1657-bin .check-grafico.svg
	find . -name __pycache__ -type d -prune -exec rm -rf {} + 2>/dev/null || true
