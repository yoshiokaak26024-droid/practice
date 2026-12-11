-- =============================================================
-- バックエンド開発 学習テキスト（第2段階）
-- 実習用データベース：街の図書館 貸出管理システム (library_practice)
-- 対応環境：MySQL 8.x（WSL Ubuntu + DBeaver 等）
-- =============================================================

-- 何度でもやり直せるように既存DBを削除してから作り直す
DROP DATABASE IF EXISTS library_practice;

CREATE DATABASE library_practice
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE library_practice;

-- -------------------------------------------------------------
-- 1. 会員テーブル (members)
--    1人の会員が複数の貸出を持つ（1対多の「1」側）
-- -------------------------------------------------------------
CREATE TABLE members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  plan VARCHAR(20) NOT NULL DEFAULT 'standard',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------------
-- 2. 書籍テーブル (books)
--    図書館の蔵書マスター（1冊の本が複数回の貸出履歴を持つ）
-- -------------------------------------------------------------
CREATE TABLE books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  author VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  published_year INT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------------
-- 3. 貸出テーブル (loans)
--    「誰が」「どの本を」「いつまで借りているか」を記録する（1対多の「多」側）
--    returned_at が NULL なら「現在貸出中（未返却）」を意味する
-- -------------------------------------------------------------
CREATE TABLE loans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member_id INT NOT NULL,
  book_id INT NOT NULL,
  loaned_date DATE NOT NULL,
  due_date DATE NOT NULL,
  returned_at DATE NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_loans_member
    FOREIGN KEY (member_id) REFERENCES members(id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_loans_book
    FOREIGN KEY (book_id) REFERENCES books(id)
    ON DELETE RESTRICT
);

-- -------------------------------------------------------------
-- サンプルデータ投入
-- -------------------------------------------------------------

-- 会員データ（5名：id=5 の伊藤さんはまだ一度も借りていない → LEFT JOIN 演習用）
INSERT INTO members (name, email, plan) VALUES
  ('佐藤 健太', 'sato@example.com', 'standard'),
  ('鈴木 花子', 'suzuki@example.com', 'premium'),
  ('高橋 翔太', 'takahashi@example.com', 'standard'),
  ('田中 美咲', 'tanaka@example.com', 'premium'),
  ('伊藤 大輔', 'ito@example.com', 'standard');

-- 書籍データ（7冊：id=7 はまだ一度も貸出されていない）
INSERT INTO books (title, author, category, published_year) VALUES
  ('データベース設計の教科書', '山田 太郎', '技術書', 2023),
  ('SQL実践トレーニング', '木村 次郎', '技術書', 2024),
  ('夜の図書館と秘密の鍵', '森本 彩', '小説', 2022),
  ('ゼロからわかるWebの仕組み', '中村 誠', '技術書', 2021),
  ('世界史を動かした珈琲', '小林 陽子', '歴史', 2020),
  ('週末に作る簡単パスタ', '斉藤 蓮', '料理', 2024),
  ('はじめての天文観測', '星野 結衣', '科学', 2023);

-- 貸出データ（8件：返却済み・貸出中・期限間近・期限切れを混ぜている）
INSERT INTO loans (member_id, book_id, loaned_date, due_date, returned_at) VALUES
  (1, 1, '2026-11-20', '2026-12-04', '2026-12-02'), -- 返却済み
  (1, 2, '2026-12-01', '2026-12-15', NULL),         -- 貸出中（期限間近）
  (2, 3, '2026-11-25', '2026-12-09', NULL),         -- 貸出中（期限切れ）
  (2, 5, '2026-12-03', '2026-12-17', NULL),         -- 貸出中
  (2, 1, '2026-11-01', '2026-11-15', '2026-11-14'), -- 返却済み
  (3, 4, '2026-11-22', '2026-12-06', NULL),         -- 貸出中（期限切れ）
  (3, 6, '2026-12-05', '2026-12-19', NULL),         -- 貸出中
  (4, 2, '2026-11-10', '2026-11-24', '2026-11-20'); -- 返却済み

-- 確認用クエリ（実行すると件数が表示される）
SELECT 'members' AS table_name, COUNT(*) AS row_count FROM members
UNION ALL
SELECT 'books', COUNT(*) FROM books
UNION ALL
SELECT 'loans', COUNT(*) FROM loans;
