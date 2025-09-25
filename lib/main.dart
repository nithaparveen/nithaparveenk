import 'package:flutter/material.dart';

void main() {
  runApp(const MyWebApp());
}

class MyWebApp extends StatelessWidget {
  const MyWebApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'My First Flutter Web App',
      home: Scaffold(
        appBar: AppBar(
          
          title: const Text("Flutter Web Demo"),
          centerTitle: true,
        ),
        body: const Center(
          child: Text(
            "Hello, Flutter Web! 🚀",
            style: TextStyle(fontSize: 24),
          ),
        ),
      ),
    );
  }
}
