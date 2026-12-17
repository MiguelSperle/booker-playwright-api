export const getTestExecutionId = (): string => {
    process.env.TEST_EXECUTION_ID ??= Date.now().toString(36); // '??' atribui o valor da direita apenas se o valor da esquerda for null ou undefined.
    return process.env.TEST_EXECUTION_ID;
};

export const getTestExecutionTag = (): string => `Qa${getTestExecutionId()}`;