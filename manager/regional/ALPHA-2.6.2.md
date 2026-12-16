# Next Gen Football Alpha 2.6.2

Wersja testowa z 16 grudnia 2026. Ścieżka w repozytorium to manager/regional/index.html. Parametr ?db=real uruchamia wariant z dostępnymi listami nazwisk. Liczby poniżej pochodzą z symulacji gry.

## Test kariery

W katalogu manager/regional można powtórzyć test w Node.js 24.

```sh
node career-test.cjs index.html 20 'Lech Poznań'
node career-test.cjs index.html 20 Oława
node smoke.cjs
```

| Klub | Sezony | Liga | Krajowe i regionalne puchary | Europa | Wolne kolejki | Saldo końcowe |
|---|---:|---:|---:|---:|---:|---:|
| Lech Poznań | 20 | 648 | 47 | 10 | 156 | 321 670 996 zł |
| Moto Jelcz Oława | 20 | 740 | 34 | 0 | 64 | 1 876 126 zł |

Test używa ziarna 2601, automatycznego składu, sponsora co sezon i zimowej regeneracji. Europejskie rozgrywki działają w trybie ręcznym sterowanym przez skrypt. Test nie prowadzi aktywnej polityki transferowej ani nie podejmuje decyzji z wiadomości. Wyłącza renderowanie i bieżące zapisy. Po każdym sezonie kompresuje stan, porównuje odczytany JSON z oryginałem i kontynuuje na odtworzonych danych. Wynik jednej symulacji nie rozstrzyga o balansie. Lech nadal gromadzi duże nadwyżki.

Test smoke.cjs przyjmuje opcjonalnie ścieżkę do poprzedniego pliku HTML. Sprawdzono migrację z 2.5.2, generowanie widoków z atrapą dokumentu, jednokrotną opłatę za obserwację i zachowanie postępu po wczytaniu. Wymaga osobnego sprawdzenia na iOS, w tym obsługi dotykowej oraz limitów miejsca na zapis.

## Zakres zmian

- Siedem symulowanych stylów rywali. Po 65 minutach przewaga i strata wpływają na nastawienie.
- Obserwacja przez dwa tygodnie i przedział potencjału zależny od skauta i bazy.
- Rozwój młodych, spadek umiejętności w późnym wieku, wymiana starszych graczy w klubach komputera.
- Automatyczny nabór po zakończeniu wieku juniora uwzględnia limity. Przy braku miejsca zawodnik kończy szkolenie bez kontraktu.
- Koszty akademii zależą od ligi. Nowe płace startowe zależą od ligi i przynależności do rezerw. Wcześniejsze umowy pozostają bez zmian. Organizacja meczu kosztuje 30% wpływów z biletów.
- Plik coverage.csv pokazuje stan bazy przy starcie bez importu herbów. Oznaczenie obecności grafiki w kodzie nie potwierdza dostępności zewnętrznego adresu. Listy nazwisk oraz ich źródła wymagają weryfikacji. Umiejętności są symulowane.

## Dalsze prace

Sprawdzić rzeczywiste kadry oraz pakiet herbów, przetestować wielosezonowe kariery na większej liczbie losowań, warunki awansów rezerw i kalendarz wolnych kolejek. Rozbudować obserwacje regionalne, kontrakty, rotację trenerów i ekran meczowy.
