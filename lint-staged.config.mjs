export default {
  '*': ['prettier --write --ignore-unknown'],
  '*.css': ['stylelint --fix'],
  '*.ts': ['eslint --max-warnings 0'],
};
