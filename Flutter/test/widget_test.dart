import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:nkui_flutter/main.dart';
import 'package:nkui_flutter/nkui_flutter.dart';

void main() {
  testWidgets('NKUI app renders', (WidgetTester tester) async {
    await tester.pumpWidget(const NKUIApp());
    expect(find.text('NKUI Flutter'), findsOneWidget);
  });

  testWidgets('core components render in light theme', (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: NKTheme.light,
        home: Scaffold(
          body: Column(
            children: [
              NKTag(label: 'tag-label', type: NKTagType.success),
              NKBadge(variant: NKBadgeVariant.count, count: 5, child: const Text('badge-child')),
              NKCard(variant: NKCardVariant.outlined, child: const Text('card-child')),
              const NKAvatar(text: 'A'),
              NKEmpty(title: 'empty-title'),
            ],
          ),
        ),
      ),
    );
    expect(find.text('tag-label'), findsOneWidget);
    expect(find.text('5'), findsOneWidget);
    expect(find.text('badge-child'), findsOneWidget);
    expect(find.text('card-child'), findsOneWidget);
    expect(find.text('empty-title'), findsOneWidget);
  });

  testWidgets('dark theme uses dark surface and readable on-colors', (WidgetTester tester) async {
    late ThemeData captured;
    await tester.pumpWidget(
      MaterialApp(
        theme: NKTheme.dark,
        home: Builder(
          builder: (context) {
            captured = Theme.of(context);
            return const Scaffold(body: SizedBox());
          },
        ),
      ),
    );
    expect(captured.brightness, Brightness.dark);
    expect(captured.scaffoldBackgroundColor, const Color(0xFF121212));
    expect(NKPalette.dark.onPrimary, const Color(0xFF121212));
  });

  testWidgets('NKInput clearable button clears text', (WidgetTester tester) async {
    String latest = 'hello';
    await tester.pumpWidget(
      MaterialApp(
        theme: NKTheme.light,
        home: Scaffold(
          body: StatefulBuilder(
            builder: (context, setState) {
              return NKInput(
                value: latest,
                clearable: true,
                onChanged: (value) {
                  setState(() => latest = value);
                },
              );
            },
          ),
        ),
      ),
    );
    expect(find.text('hello'), findsOneWidget);
    await tester.tap(find.byIcon(Icons.close));
    await tester.pump();
    expect(latest, '');
  });
}
