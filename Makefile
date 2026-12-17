.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1049 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1049 demo
grafico:
	./bin/ara1049 grafico assets/grafico.svg
serve:
	./bin/ara1049 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1049 grafico /tmp/ara1049-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1049-grafico-check.svg
	./bin/ara1049 demo > /dev/null
	./bin/ara1049 simular exemplo/entrada.json > /dev/null
clean:
	rm -rf node_modules dist
